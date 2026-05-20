import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { PostStatus } from '@prisma/client';

@Injectable()
export class BlogService {
  constructor(private prisma: PrismaService) {}

  async getCategories() {
    return this.prisma.blogCategory.findMany({
      orderBy: { name: 'asc' },
    });
  }

  async getCategoryBySlug(slug: string) {
    const cat = await this.prisma.blogCategory.findUnique({
      where: { slug },
      include: { posts: { include: { author: true } } },
    });
    if (!cat) throw new NotFoundException('Blog category not found');
    return cat;
  }

  async getPosts(filter?: { categorySlug?: string; tag?: string }) {
    const where: any = { status: PostStatus.PUBLISHED };
    if (filter?.categorySlug) {
      where.category = { slug: filter.categorySlug };
    }
    if (filter?.tag) {
      where.tags = { has: filter.tag };
    }
    return this.prisma.blogPost.findMany({
      where,
      include: { category: true, author: true },
      orderBy: { publishedAt: 'desc' },
    });
  }

  async getPostBySlug(slug: string) {
    const post = await this.prisma.blogPost.findUnique({
      where: { slug },
      include: { category: true, author: true },
    });
    if (!post || post.status !== PostStatus.PUBLISHED) {
      throw new NotFoundException('Blog article not found');
    }
    return post;
  }

  async getAdminPosts() {
    return this.prisma.blogPost.findMany({
      include: { category: true, author: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async createPost(authorId: string, data: any) {
    return this.prisma.blogPost.create({
      data: {
        authorId,
        categoryId: data.categoryId,
        slug: data.slug,
        title: data.title,
        content: data.content,
        summary: data.summary,
        coverImage: data.coverImage,
        seoTitle: data.seoTitle,
        seoDescription: data.seoDescription,
        tags: data.tags || [],
        status: data.status || PostStatus.DRAFT,
        publishedAt: data.status === PostStatus.PUBLISHED ? new Date() : null,
      },
    });
  }
}
