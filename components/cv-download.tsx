'use client';

import { useLanguage } from './language-context';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';

interface CVDownloadProps {
  variant?: 'default' | 'outline' | 'secondary' | 'ghost' | 'link' | 'destructive';
  size?: 'default' | 'sm' | 'lg' | 'icon';
  className?: string;
}

export function CVDownload({ variant = 'default', size = 'default', className }: CVDownloadProps) {
  const { language } = useLanguage();

  const getCVPath = () => {
    return language === 'th' ? '/CV_Wuttichai.md' : '/CV_Wuttichai_EN.md';
  };

  const getCVFileName = () => {
    return language === 'th' 
      ? 'CV_Wuttichai_Jitphunpon_TH.md' 
      : 'CV_Wuttichai_Jitphunpon_EN.md';
  };

  return (
    <Button 
      variant={variant} 
      size={size} 
      className={className}
      asChild
    >
      <a href={getCVPath()} download={getCVFileName()}>
        <Download className="h-4 w-4 mr-2" />
        CV
      </a>
    </Button>
  );
}
