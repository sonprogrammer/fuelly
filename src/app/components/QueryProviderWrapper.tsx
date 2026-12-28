'use client';
import { ReactNode, useEffect } from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

import { queryClient } from '@/lib/query-client';

export default function QueryProviderWrapper({children}: {children: ReactNode}){
    // 예전 버전이 브라우저에 남겨 둔 사용자 정보와 로딩 시간을 지운다
    useEffect(() => {
        localStorage.removeItem('user')
        localStorage.removeItem('last_loading_ms')
    }, [])

    return (
        <QueryClientProvider client={queryClient}>
          {children}
          <ReactQueryDevtools initialIsOpen={false} />
        </QueryClientProvider>
      );
}