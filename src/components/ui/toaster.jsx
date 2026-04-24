import { createToaster } from "@chakra-ui/react";

export const toaster = createToaster({
  placement: 'bottom-end',
  overlap: false,
  gap: 16,
  duration: 3000,
  meta: { closable: true },
});

export { Toaster } from '@chakra-ui/toast';