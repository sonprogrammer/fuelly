
import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from 'jose'


const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET
)

export async function proxy(req: NextRequest) {
  const pathname = req.nextUrl.pathname

  if (
    pathname === '/api/check-email' ||
    pathname === '/api/kakao-login' ||
    pathname === '/api/regular-login' ||
    pathname === '/api/register' ||
    pathname === '/api/refresh' ||
    pathname === '/api/Logout' || 
    pathname === '/api/clear-refresh' ||
    pathname === '/api/cron/daily-reminder' // 자체 비밀 키(CRON_SECRET)로 확인한다
  ) {
    return NextResponse.next()
  }
  const header = req.headers.get('Authorization')
  const accessToken = header?.split(' ')[1]
  const refreshToken = req.cookies.get('fuellyRefreshToken')?.value


  if (!refreshToken) {
    return NextResponse.json({ message: 'no refreshtoken' }, { status: 401 })
  }

  if (!accessToken) {
    return NextResponse.json({message: 'no accessToken proxy'}, { status: 401})
  }
  // !엑세스토큰 검증
  try {
    await jwtVerify(accessToken, JWT_SECRET);
    return NextResponse.next();

  } catch (err) {
    console.error("proxy jwt error:", err)
    return NextResponse.json({message:'invalid access token'}, {status: 401})
  }
}
export const config = {
  matcher: ['/api/:path*',],
}