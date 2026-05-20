import { Controller, Get, Post, Body, Query, Param, UseGuards, Request } from '@nestjs/common';
import { BlogService } from './blog.service';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UserRole } from '@prisma/client';

@Controller('blog')
export class BlogController {
  constructor(private blogService: BlogService) {}

  @Get('categories')
  async getCategories() {
    return this.blogService.getCategories();
  }

  @Get('categories/:slug')
  async getCategory(@Param('slug') slug: string) {
    return this.blogService.getCategoryBySlug(slug);
  }

  @Get('posts')
  async getPosts(@Query('category') categorySlug?: string, @Query('tag') tag?: string) {
    return this.blogService.getPosts({ categorySlug, tag });
  }

  @Get('posts/:slug')
  async getPost(@Param('slug') slug: string) {
    return this.blogService.getPostBySlug(slug);
  }

  @Get('admin/posts')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.EDITOR)
  async getAdminPosts() {
    return this.blogService.getAdminPosts();
  }

  @Post('posts')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.EDITOR)
  async createPost(@Request() req: any, @Body() body: any) {
    return this.blogService.createPost(req.user.id, body);
  }
}
