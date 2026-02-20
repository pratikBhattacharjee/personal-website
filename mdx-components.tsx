import type { MDXComponents } from 'mdx/types';
import { useMDXComponents } from '@mdx-js/react';

export function useComponents(components: MDXComponents): MDXComponents {
  return useMDXComponents(components);
}




