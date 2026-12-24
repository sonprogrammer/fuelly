import type { NextConfig } from "next";


const nextConfig: NextConfig = {
    // 음식 그림은 미리 줄여 둔 WebP라 변환하지 않고(unoptimized) 기기에 오래 저장한다. 그림을 바꿀 때는 파일 이름도 바꾼다.
    headers: async () => [{
        source: '/food/:image*.webp',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }]
    }],
    // compiler: {
    //     removeConsole: {
    //         exclude: ['error']
    //     }
    // }
};
export default nextConfig;
