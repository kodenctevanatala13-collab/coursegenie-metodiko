'use client';

import { useState } from 'react';
import { Upload, File, X, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

interface UploadedFile {
  id: string;
  name: string;
  type: string;
  size: number;
  status: 'uploading' | 'analyzing' | 'completed' | 'error';
  summary?: string;
  deepAnalysis?: string;
  recommendations?: string[];
  error?: string;
}

interface FileUploadProps {
  userPlan: 'BASIC' | 'CURATOR' | 'METHODOLOGIST';
  onFilesAnalyzed?: (files: UploadedFile[]) => void;
}

export default function FileUpload({ userPlan, onFilesAnalyzed }: FileUploadProps) {
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFiles = Array.from(e.dataTransfer.files);
    handleFiles(droppedFiles);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      handleFiles(selectedFiles);
    }
  };

  const handleFiles = async (fileList: File[]) => {
    // Фильтруем поддерживаемые форматы
    const supportedTypes = [
      'application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/vnd.openxmlformats-officedocument.presentationml.presentation',
      'text/plain',
      'image/jpeg',
      'image/png',
      'video/mp4'
    ];

    const validFiles = fileList.filter(file => supportedTypes.includes(file.type));

    // Добавляем файлы в список с статусом "uploading"
    const newFiles: UploadedFile[] = validFiles.map(file => ({
      id: Math.random().toString(36).substr(2, 9),
      name: file.name,
      type: file.type,
      size: file.size,
      status: 'uploading'
    }));

    setFiles(prev => [...prev, ...newFiles]);

    // Загружаем и анализируем файлы
    for (const file of validFiles) {
      await uploadAndAnalyze(file, newFiles.find(f => f.name === file.name)!.id);
    }
  };

  const uploadAndAnalyze = async (file: File, fileId: string) => {
    try {
      // 1. Извлекаем текст из файла
      const fileContent = await extractTextFromFile(file);
      
      if (!fileContent || fileContent.length < 50) {
        throw new Error('Не удалось извлечь текст из файла');
      }

      // 2. Загрузка файла на сервер
      const formData = new FormData();
      formData.append('file', file);
      formData.append('userPlan', userPlan);

      const uploadResponse = await fetch('/api/files/upload', {
        method: 'POST',
        body: formData,
      });

      if (!uploadResponse.ok) {
        throw new Error('Ошибка загрузки файла');
      }

      const uploadData = await uploadResponse.json();

      // Обновляем статус: загружен, начинаем анализ
      setFiles(prev =>
        prev.map(f =>
          f.id === fileId ? { ...f, status: 'analyzing' } : f
        )
      );

      // 3. Анализ файла
      const analyzeResponse = await fetch('/api/files/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fileId: uploadData.fileId,
          fileContent,
          fileName: file.name,
          fileType: file.type,
          userPlan
        }),
      });

      if (!analyzeResponse.ok) {
        throw new Error('Ошибка анализа файла');
      }

      const analyzeData = await analyzeResponse.json();

      // Обновляем файл с результатами анализа
      setFiles(prev => {
        const updated = prev.map(f =>
          f.id === fileId
            ? {
                ...f,
                status: 'completed',
                summary: analyzeData.summary,
                deepAnalysis: analyzeData.deepAnalysis,
                recommendations: analyzeData.recommendations
              }
            : f
        );
        
        // Уведомляем родительский компонент
        if (onFilesAnalyzed) {
          onFilesAnalyzed(updated.filter(f => f.status === 'completed'));
        }
        
        return updated;
      });

    } catch (error) {
      console.error('Error uploading/analyzing file:', error);
      setFiles(prev =>
        prev.map(f =>
          f.id === fileId
            ? { ...f, status: 'error', error: 'Не удалось обработать файл' }
            : f
        )
      );
    }
  };

  const removeFile = (fileId: string) => {
    setFiles(prev => prev.filter(f => f.id !== fileId));
  };

  return (
    <div className="space-y-6">
      {/* Зона загрузки */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
          isDragging
            ? 'border-[#D4AF37] bg-[#D4AF37]/5'
            : 'border-gray-300 hover:border-[#D4AF37]'
        }`}
      >
        <Upload className="w-12 h-12 mx-auto mb-4 text-[#8B1538]" />
        <p className="text-lg font-medium mb-2">
          Перетащите файлы сюда или нажмите для выбора
        </p>
        <p className="text-sm text-gray-500 mb-4">
          Поддерживаются: PDF, DOCX, PPTX, TXT, JPG, PNG, MP4
        </p>
        <input
          type="file"
          multiple
          accept=".pdf,.docx,.pptx,.txt,.jpg,.jpeg,.png,.mp4"
          onChange={handleFileInput}
          className="hidden"
          id="file-input"
        />
        <label
          htmlFor="file-input"
          className="inline-block px-6 py-3 bg-[#8B1538] text-white rounded-lg cursor-pointer hover:bg-[#6B1028] transition-colors"
        >
          Выбрать файлы
        </label>
      </div>

      {/* Информация о тарифе */}
      <div className="bg-[#D4AF37]/10 border border-[#D4AF37] rounded-lg p-4">
        <p className="text-sm">
          <strong>Ваш тариф: {userPlan === 'BASIC' ? 'Базовый' : userPlan === 'CURATOR' ? 'Куратор' : 'Методолог'}</strong>
        </p>
        <p className="text-sm text-gray-600 mt-1">
          {userPlan === 'BASIC' && '• Умный summary (краткий анализ ключевых моментов)'}
          {(userPlan === 'CURATOR' || userPlan === 'METHODOLOGIST') && '• Глубокий анализ (полное чтение и детальные рекомендации)'}
        </p>
      </div>

      {/* Список загруженных файлов */}
      {files.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Загруженные материалы ({files.length})</h3>
          {files.map(file => (
            <div
              key={file.id}
              className="border border-gray-200 rounded-lg p-4 bg-white shadow-sm"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-start gap-3 flex-1">
                  <File className="w-5 h-5 text-[#8B1538] mt-1" />
                  <div className="flex-1">
                    <p className="font-medium">{file.name}</p>
                    <p className="text-sm text-gray-500">{formatFileSize(file.size)}</p>
                  </div>
                </div>
                
                {/* Статус */}
                <div className="flex items-center gap-2">
                  {file.status === 'uploading' && (
                    <>
                      <Loader2 className="w-5 h-5 text-blue-500 animate-spin" />
                      <span className="text-sm text-blue-500">Загрузка...</span>
                    </>
                  )}
                  {file.status === 'analyzing' && (
                    <>
                      <Loader2 className="w-5 h-5 text-[#D4AF37] animate-spin" />
                      <span className="text-sm text-[#D4AF37]">Анализ...</span>
                    </>
                  )}
                  {file.status === 'completed' && (
                    <>
                      <CheckCircle className="w-5 h-5 text-green-500" />
                      <span className="text-sm text-green-500">Готово</span>
                    </>
                  )}
                  {file.status === 'error' && (
                    <>
                      <AlertCircle className="w-5 h-5 text-red-500" />
                      <span className="text-sm text-red-500">Ошибка</span>
                    </>
                  )}
                  <button
                    onClick={() => removeFile(file.id)}
                    className="ml-2 p-1 hover:bg-gray-100 rounded"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Результаты анализа */}
              {file.status === 'completed' && (
                <div className="mt-4 pt-4 border-t border-gray-200 space-y-3">
                  {file.summary && (
                    <div>
                      <p className="text-sm font-medium text-[#8B1538] mb-1">📝 Краткое содержание:</p>
                      <p className="text-sm text-gray-700">{file.summary}</p>
                    </div>
                  )}
                  
                  {file.deepAnalysis && (
                    <div>
                      <p className="text-sm font-medium text-[#8B1538] mb-1">🔍 Глубокий анализ:</p>
                      <p className="text-sm text-gray-700 whitespace-pre-wrap">{file.deepAnalysis}</p>
                    </div>
                  )}
                  
                  {file.recommendations && file.recommendations.length > 0 && (
                    <div>
                      <p className="text-sm font-medium text-[#8B1538] mb-2">💡 Рекомендации по использованию:</p>
                      <ul className="space-y-1">
                        {file.recommendations.map((rec, idx) => (
                          <li key={idx} className="text-sm text-gray-700 flex gap-2">
                            <span className="text-[#D4AF37]">→</span>
                            <span>{rec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {file.status === 'error' && file.error && (
                <p className="mt-2 text-sm text-red-500">{file.error}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/**
 * Извлечение текста из файла на клиенте
 * Для TXT файлов - прямое чтение
 * Для PDF/DOCX/PPTX - пока заглушка (TODO: добавить библиотеки)
 */
async function extractTextFromFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      const content = e.target?.result as string;
      
      if (file.type === 'text/plain') {
        // TXT файлы - прямое чтение
        resolve(content);
      } else {
        // Для PDF/DOCX/PPTX - заглушка
        // TODO: Интегрировать pdf.js, mammoth.js, etc.
        resolve(`[Просмотр файла ${file.name}]

Файл: ${file.name}
Тип: ${file.type}
Размер: ${(file.size / 1024).toFixed(2)} KB

Это демонстрационный текст для тестирования анализа.

Для production-версии здесь будет полный текст, извлечённый из ${file.type}.

Материал готов к анализу с помощью AI-методолога METODIKO.`);
      }
    };

    reader.onerror = () => reject(new Error('Ошибка чтения файла'));

    reader.readAsText(file);
  });
}

/**
 * Форматирование размера файла
 */
function formatFileSize(bytes: number): string {
  if (bytes < 1024) return bytes + ' Б';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' КБ';
  return (bytes / (1024 * 1024)).toFixed(1) + ' МБ';
}
