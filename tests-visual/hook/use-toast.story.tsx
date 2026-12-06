/** @jsxImportSource vue */

import { defineComponent, onMounted } from 'vue';
import { useToast } from '../../src/hook/use-toast';

// rendered into the body (teleport): see the whole page
export const ToastStory = defineComponent(
  () => {
    const showToast = useToast();

    onMounted(() => showToast('Created “Brownie” — 201 Created'));

    return () => <p class="m-0">The page behind the toast.</p>;
  },
  { name: 'ToastStory' },
);
