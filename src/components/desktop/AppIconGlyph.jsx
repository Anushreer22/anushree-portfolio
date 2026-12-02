import {
  User,
  FolderGit2,
  GitPullRequest,
  Network,
  Bot,
  FileText,
  Send,
} from 'lucide-react';

const ICON_MAP = {
  User,
  FolderGit2,
  GitPullRequest,
  Network,
  Bot,
  FileText,
  Send,
};

export default function AppIconGlyph({ name, size = 20, className = '' }) {
  const IconComponent = ICON_MAP[name] || User;
  return <IconComponent size={size} className={className} />;
}
