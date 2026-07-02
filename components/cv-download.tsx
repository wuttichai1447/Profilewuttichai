'use client';

import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';

interface CVDownloadProps {
  variant?: 'default' | 'outline' | 'secondary' | 'ghost' | 'link' | 'destructive';
  size?: 'default' | 'sm' | 'lg' | 'icon';
  className?: string;
}

export function CVDownload({ variant = 'default', size = 'default', className }: CVDownloadProps) {
  const cvPath = '/CV_Wuttichai.pdf';
  const cvFileName = 'Wuttichai_CV_2026.pdf';

  return (
    <Button 
      variant={variant} 
      size={size} 
      className={className}
      asChild
    >
      <a href={cvPath} download={cvFileName}>
        <Download className="h-4 w-4 mr-2" />
        CV
      </a>
    </Button>
  );
}
