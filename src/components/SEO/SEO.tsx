import React from "react";
import Head from "next/head";
import { Post } from "../../../types/Post";
import config from "../../../config/config";
import SchemaOrg from "./SchemaOrg";

interface DataPage {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
}

export interface SeoProps {
  dataPage?: DataPage;
  postData?: Post;
  isBlogPost?: boolean;
}

const toAbsoluteUrl = (value?: string) => {
  if (!value) return config.siteUrl;

  try {
    return new URL(value, config.siteUrl).toString();
  } catch {
    return config.siteUrl;
  }
};

const Seo: React.FC<SeoProps> = ({ dataPage, postData, isBlogPost = false }) => {
  const postMeta = dataPage || postData || undefined;

  const title = postMeta?.title || config.siteTitle;
  const description = postMeta?.description || config.siteDescription;
  const image = toAbsoluteUrl(postData?.thumbnail || dataPage?.image || config.siteLogo);

  const url = toAbsoluteUrl(
    (postData ? `/blog/${postData.slug}` : undefined) || dataPage?.url || "/"
  );
  const date = isBlogPost ? postData?.date : undefined;

  return (
    <Head>
      {/* General tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="image" content={image} />

      <link rel="canonical" href={url} />

      {/* OpenGraph tags */}
      <meta property="og:url" content={url} />
      <meta property="og:type" content={isBlogPost ? "article" : "website"} />
      <meta property="og:site_name" content={config.siteTitleShort} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:image:secure_url" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={title} />

      {/* Twitter Card tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content={config.twitter} />
      <meta name="twitter:creator" content={config.twitter} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:image:alt" content={title} />

      <SchemaOrg
        isBlogPost={isBlogPost}
        url={url}
        title={title}
        image={image}
        description={description}
        date={date}
        siteUrl={config.siteUrl}
        authorName={config.authorName}
        defaultTitle={config.siteTitle}
      />
    </Head>
  );
};

export default Seo;
