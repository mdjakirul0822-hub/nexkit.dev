import React from 'react';
import {
  CodeXml,
  Terminal,
  Bot,
  Sparkles,
  ShieldCheck,
  LockKeyhole,
  Clock,
  Hash,
  Component,
  Camera,
  Layers,
  FileText,
  EyeOff,
  Video,
  Calculator,
  TrendingUp,
  GitCompare,
  ShieldAlert,
  Flame,
  Lock,
  Zap,
} from 'lucide-react';

interface ToolIconProps {
  name: string;
  className?: string;
}

export function ToolIcon({ name, className = 'w-5 h-5' }: ToolIconProps) {
  switch (name) {
    case 'GitCompare':
      return <GitCompare className={className} />;
    case 'ShieldAlert':
      return <ShieldAlert className={className} />;
    case 'FileText':
      return <FileText className={className} />;
    case 'EyeOff':
      return <EyeOff className={className} />;
    case 'Video':
      return <Video className={className} />;
    case 'Calculator':
    case 'TrendingUp':
      return <Calculator className={className} />;
    case 'CodeXml':
      return <CodeXml className={className} />;
    case 'Terminal':
      return <Terminal className={className} />;
    case 'Bot':
      return <Bot className={className} />;
    case 'Sparkles':
      return <Sparkles className={className} />;
    case 'ShieldCheck':
      return <ShieldCheck className={className} />;
    case 'LockKeyhole':
      return <LockKeyhole className={className} />;
    case 'Clock':
      return <Clock className={className} />;
    case 'Hash':
      return <Hash className={className} />;
    case 'Component':
      return <Component className={className} />;
    case 'Camera':
      return <Camera className={className} />;
    case 'Flame':
      return <Flame className={className} />;
    case 'Lock':
      return <Lock className={className} />;
    case 'Zap':
      return <Zap className={className} />;
    default:
      return <Layers className={className} />;
  }
}
