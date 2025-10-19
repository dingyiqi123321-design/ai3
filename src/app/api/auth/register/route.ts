import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { email, username, password } = await request.json();

    // 验证输入
    if (!email || !username || !password) {
      return NextResponse.json(
        { error: '请填写所有必填字段' },
        { status: 400 }
      );
    }

    // 验证邮箱格式
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: '请输入有效的邮箱地址' },
        { status: 400 }
      );
    }

    // 验证密码长度
    if (password.length < 6) {
      return NextResponse.json(
        { error: '密码长度至少为6位' },
        { status: 400 }
      );
    }

    // 检查用户是否已存在
    let existingUsers = [];
    try {
      const usersData = typeof window !== 'undefined' ? localStorage.getItem('users') : null;
      existingUsers = usersData ? JSON.parse(usersData) : [];
    } catch {
      existingUsers = [];
    }

    const userExists = existingUsers.some((user: any) => 
      user.email === email || user.username === username
    );

    if (userExists) {
      return NextResponse.json(
        { error: '用户名或邮箱已存在' },
        { status: 409 }
      );
    }

    // 直接创建新用户
    const newUser = {
      id: Date.now().toString(),
      email,
      username,
      password, // 在实际应用中应该加密密码
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${username}`,
      createdAt: new Date().toISOString(),
      lastLoginAt: new Date().toISOString(),
      emailVerified: true // 跳过邮箱验证，直接设为已验证
    };

    // 保存用户到本地存储（在实际应用中应该保存到数据库）
    existingUsers.push(newUser);
    
    // 由于这是服务器端，我们需要返回用户信息让客户端处理存储
    return NextResponse.json({
      message: '注册成功',
      user: {
        id: newUser.id,
        email: newUser.email,
        username: newUser.username,
        avatar: newUser.avatar,
        createdAt: newUser.createdAt,
        lastLoginAt: newUser.lastLoginAt,
        emailVerified: newUser.emailVerified
      },
      users: existingUsers // 返回所有用户数据供客户端更新
    });

  } catch (error) {
    console.error('注册错误:', error);
    return NextResponse.json(
      { error: '注册失败，请稍后重试' },
      { status: 500 }
    );
  }
}