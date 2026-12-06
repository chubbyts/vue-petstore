/** @jsxImportSource vue */

import { createApp, h } from 'vue';
import { createMemoryHistory, createRouter } from 'vue-router';
import { PageErrorProvider } from '../../src/hook/use-page-error';
import { ToastProvider } from '../../src/hook/use-toast';
import { stories } from '../stories';
import '../../src/index.css';

// story.html?story=button, the theme follows the color scheme of the browser (like the app without a stored choice)
const storyName = new URLSearchParams(window.location.search).get('story') ?? '';

document.documentElement.setAttribute(
  'data-theme',
  window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark',
);

const Story = stories[storyName];

createApp(() => (
  <ToastProvider>
    <PageErrorProvider>
      <div data-testid="story" class="bg-canvas inline-block p-4">
        {Story ? h(Story) : <p>Unknown story: {storyName}</p>}
      </div>
    </PageErrorProvider>
  </ToastProvider>
))
  // the links of the components need a router: every path matches, nothing rendered by it
  .use(
    createRouter({
      history: createMemoryHistory(),
      routes: [{ path: '/:pathMatch(.*)*', component: { render: () => null } }],
    }),
  )
  .mount('#root');
