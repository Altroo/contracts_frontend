import {PdfPreviewProvider} from '@/providers/pdfPreviewProvider';
import {type ReactNode} from 'react';
import {ChatAIAssistant} from '@/components/chat-ai/ChatAIAssistant';
import AppUpdate from '@/components/shared/appUpdate/appUpdate';

const DashboardLayout = ({children}: { children: ReactNode }) => {
  return <section><AppUpdate/><PdfPreviewProvider>{children}</PdfPreviewProvider><ChatAIAssistant/></section>;
};

export default DashboardLayout;
