import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';

const prisma = new PrismaClient();

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File;
    const userPlan = formData.get('userPlan') as string;
    const userId = formData.get('userId') as string || 'test-user'; // TODO: Получить из сессии
    const courseId = formData.get('courseId') as string | null;

    if (!file) {
      return NextResponse.json(
        { error: 'No file provided' },
        { status: 400 }
      );
    }

    // Проверяем тип файла
    const supportedTypes = [
      'application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/vnd.openxmlformats-officedocument.presentationml.presentation',
      'text/plain',
      'image/jpeg',
      'image/png',
      'video/mp4'
    ];

    if (!supportedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: 'Unsupported file type' },
        { status: 400 }
      );
    }

    // Создаём директорию для загрузок, если её нет
    const uploadsDir = path.join(process.cwd(), 'uploads', userId);
    try {
      await mkdir(uploadsDir, { recursive: true });
    } catch (error) {
      // Директория уже существует
    }

    // Генерируем уникальное имя файла
    const timestamp = Date.now();
    const safeFileName = file.name.replace(/[^a-zA-Z0-9.-]/g, '_');
    const uniqueFileName = `${timestamp}_${safeFileName}`;
    const filePath = path.join(uploadsDir, uniqueFileName);

    // Сохраняем файл на диск
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    await writeFile(filePath, buffer);

    // Сохраняем метаданные в базу данных
    const uploadedFile = await prisma.uploadedFile.create({
      data: {
        userId,
        courseId,
        fileName: file.name,
        fileType: getFileExtension(file.type),
        fileSize: file.size,
        filePath: `/uploads/${userId}/${uniqueFileName}`,
        userPlan: userPlan || 'BASIC',
      },
    });

    return NextResponse.json({
      success: true,
      fileId: uploadedFile.id,
      fileName: file.name,
      fileSize: file.size,
      filePath: uploadedFile.filePath,
    });

  } catch (error: any) {
    console.error('Upload Error:', error);
    
    return NextResponse.json(
      { 
        error: 'Failed to upload file',
        details: error.message 
      },
      { status: 500 }
    );
  }
}

/**
 * Определяем расширение файла по MIME типу
 */
function getFileExtension(mimeType: string): string {
  const mimeMap: { [key: string]: string } = {
    'application/pdf': 'pdf',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'docx',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation': 'pptx',
    'text/plain': 'txt',
    'image/jpeg': 'jpg',
    'image/png': 'png',
    'video/mp4': 'mp4',
  };
  return mimeMap[mimeType] || 'unknown';
}

/**
 * GET: Получить список загруженных файлов пользователя
 */
export async function GET(req: NextRequest) {
  try {
    const userId = req.nextUrl.searchParams.get('userId') || 'test-user';
    const courseId = req.nextUrl.searchParams.get('courseId');

    const files = await prisma.uploadedFile.findMany({
      where: {
        userId,
        ...(courseId ? { courseId } : {}),
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return NextResponse.json({ files });

  } catch (error: any) {
    console.error('Get Files Error:', error);
    
    return NextResponse.json(
      { error: 'Failed to get files' },
      { status: 500 }
    );
  }
}
