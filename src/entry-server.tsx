import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { AppShell } from './App';
import { getPageMeta } from './seo';

export type RenderResult = {
  html: string;
  title: string;
  description: string;
};

export function renderRoute(url: string): RenderResult {
  const html = renderToString(
    <StaticRouter location={url}>
      <AppShell />
    </StaticRouter>,
  );
  const meta = getPageMeta(url);

  return {
    html,
    title: meta.title,
    description: meta.description,
  };
}
