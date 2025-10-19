import { NextRequest, NextResponse } from 'next/server';

// 导入注册路由中的数据
let pendingVerifications: Map<string, any>;
let users: any[];

// 动态导入以避免循环依赖
async function getPendingData() {
  if (!pendingVerifications || !users) {
    const registerModule = await import('../register/route');
    pendingVerifications = registerModule.pendingVerifications;
    users = registerModule.users;
  }
  return { pendingVerifications, users };
}

export async function POST(request: NextRequest) {
  try {
    const { verificationId, code } = await request.json();

    if (!verificationId || !code) {
      return NextResponse.json(
        { error: '验证ID和验证码都是必填项' },
        { status: 400 }
      );
    }

    const { pendingVerifications, users } = await getPendingData();
    const pendingUser = pendingVerifications.get(verificationId);

    if (!pendingUser) {
      return NextResponse.json(
        { error: '无效的验证ID' },
        { status: 400 }
      );
    }

    // 检查验证码是否过期
    if (Date.now() > pendingUser.expiresAt) {
      pendingVerifications.delete(verificationId);
      return NextResponse.json(
        { error: '验证码已过期，请重新注册' },
        { status: 400 }
      );
    }

    // 验证验证码
    if (pendingUser.code !== code.toUpperCase()) {
      return NextResponse.json(
        { error: '验证码错误' },
        { status: 400 }
      );
    }

    // 创建用户
    const newUser = {
      id: Math.random().toString(36).substring(2, 15),
      username: pendingUser.username,
      email: pendingUser.email,
      password: pendingUser.password,
      avatar: `https://images.unsplash.com/photo-${Math.floor(Math.random() * 1000000000)}?w=150&h=150&fit=crop&crop=face`,
      createdAt: new Date().toISOString(),
      lastLoginAt: new Date().toISOString(),
      emailVerified: true
    };

    users.push(newUser);
    pendingVerifications.delete(verificationId);

    // 返回用户信息（不包含密码）
    const { password, ...userWithoutPassword } = newUser;

    return NextResponse.json({
      message: '邮箱验证成功，账户已创建',
      user: userWithoutPassword
    });

  } catch (error) {
    console.error('验证错误:', error);
    return NextResponse.json(
      { error: '验证失败，请重试' },
      { status: 500 }
    );
  }
}