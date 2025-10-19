import nodemailer from 'nodemailer';

export class EmailService {
  private static transporter: nodemailer.Transporter | null = null;

  private static getTransporter() {
    if (!this.transporter) {
      // 在生产环境中，这些配置应该从环境变量中读取
      this.transporter = nodemailer.createTransporter({
        // 使用Gmail SMTP (示例配置)
        service: 'gmail',
        auth: {
          user: process.env.EMAIL_USER || 'your-email@gmail.com',
          pass: process.env.EMAIL_PASS || 'your-app-password'
        }
      });

      // 如果没有配置真实的邮件服务，使用测试账户
      if (!process.env.EMAIL_USER) {
        console.log('⚠️  邮件服务未配置，使用模拟发送');
        this.transporter = nodemailer.createTransporter({
          host: 'smtp.ethereal.email',
          port: 587,
          secure: false,
          auth: {
            user: 'ethereal.user@ethereal.email',
            pass: 'ethereal.pass'
          }
        });
      }
    }
    return this.transporter;
  }

  static async sendVerificationEmail(email: string, verificationCode: string): Promise<void> {
    const transporter = this.getTransporter();

    const mailOptions = {
      from: process.env.EMAIL_FROM || '"项目管理系统" <noreply@projectmanager.com>',
      to: email,
      subject: '邮箱验证 - 项目管理系统',
      html: `
        <div style="max-width: 600px; margin: 0 auto; padding: 20px; font-family: Arial, sans-serif;">
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #333; margin-bottom: 10px;">项目管理系统</h1>
            <p style="color: #666; font-size: 16px;">邮箱验证</p>
          </div>
          
          <div style="background: #f8f9fa; padding: 30px; border-radius: 10px; margin-bottom: 30px;">
            <h2 style="color: #333; margin-bottom: 20px; text-align: center;">验证您的邮箱地址</h2>
            <p style="color: #666; font-size: 16px; line-height: 1.6; margin-bottom: 25px;">
              感谢您注册我们的项目管理系统！请使用以下验证码完成注册：
            </p>
            
            <div style="text-align: center; margin: 30px 0;">
              <div style="display: inline-block; background: #007bff; color: white; padding: 15px 30px; border-radius: 8px; font-size: 24px; font-weight: bold; letter-spacing: 3px;">
                ${verificationCode}
              </div>
            </div>
            
            <p style="color: #666; font-size: 14px; text-align: center;">
              验证码将在15分钟后过期
            </p>
          </div>
          
          <div style="text-align: center; color: #999; font-size: 12px;">
            <p>如果您没有注册我们的服务，请忽略此邮件。</p>
            <p>© 2024 项目管理系统. 保留所有权利。</p>
          </div>
        </div>
      `
    };

    try {
      const info = await transporter.sendMail(mailOptions);
      console.log('邮件发送成功:', info.messageId);
      
      // 如果使用测试账户，打印预览链接
      if (!process.env.EMAIL_USER) {
        console.log('📧 邮件预览链接:', nodemailer.getTestMessageUrl(info));
        console.log('📧 验证码:', verificationCode);
      }
    } catch (error) {
      console.error('邮件发送失败:', error);
      throw new Error('邮件发送失败');
    }
  }

  static async sendPasswordResetEmail(email: string, resetToken: string): Promise<void> {
    const transporter = this.getTransporter();
    const resetUrl = `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/reset-password?token=${resetToken}`;

    const mailOptions = {
      from: process.env.EMAIL_FROM || '"项目管理系统" <noreply@projectmanager.com>',
      to: email,
      subject: '密码重置 - 项目管理系统',
      html: `
        <div style="max-width: 600px; margin: 0 auto; padding: 20px; font-family: Arial, sans-serif;">
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #333; margin-bottom: 10px;">项目管理系统</h1>
            <p style="color: #666; font-size: 16px;">密码重置</p>
          </div>
          
          <div style="background: #f8f9fa; padding: 30px; border-radius: 10px; margin-bottom: 30px;">
            <h2 style="color: #333; margin-bottom: 20px; text-align: center;">重置您的密码</h2>
            <p style="color: #666; font-size: 16px; line-height: 1.6; margin-bottom: 25px;">
              我们收到了您的密码重置请求。点击下面的按钮来重置您的密码：
            </p>
            
            <div style="text-align: center; margin: 30px 0;">
              <a href="${resetUrl}" style="display: inline-block; background: #dc3545; color: white; padding: 15px 30px; border-radius: 8px; text-decoration: none; font-weight: bold;">
                重置密码
              </a>
            </div>
            
            <p style="color: #666; font-size: 14px; text-align: center;">
              此链接将在1小时后过期
            </p>
          </div>
          
          <div style="text-align: center; color: #999; font-size: 12px;">
            <p>如果您没有请求密码重置，请忽略此邮件。</p>
            <p>© 2024 项目管理系统. 保留所有权利。</p>
          </div>
        </div>
      `
    };

    try {
      const info = await transporter.sendMail(mailOptions);
      console.log('密码重置邮件发送成功:', info.messageId);
    } catch (error) {
      console.error('密码重置邮件发送失败:', error);
      throw new Error('密码重置邮件发送失败');
    }
  }
}