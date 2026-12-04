import { useApp } from '../../context/AppContext';
import Modal from '../ui/Modal';
import PreviewDialog from './PreviewDialog';
import ActionDialog from './ActionDialog';
import PlanDialog from './PlanDialog';
import DiagnosticDialog from './DiagnosticDialog';
import AskAIDialog from './AskAIDialog';
import InfoDialog from './InfoDialog';

export default function DialogHost() {
  const { dialog, closeDialog } = useApp();
  const views = {
    preview: PreviewDialog, action: ActionDialog, plan: PlanDialog,
    diagnostic: DiagnosticDialog, askAI: AskAIDialog, info: InfoDialog,
  };
  const View = dialog ? views[dialog.type] : null;
  return (
    <Modal open={!!dialog} onClose={closeDialog} label="Dialog" className={dialog?.type === 'askAI' ? 'max-w-xl' : undefined}>
      {View && <View {...dialog} onClose={closeDialog} />}
    </Modal>
  );
}
