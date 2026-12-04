import reportEventAttachmentFailure from "./failure-reporting.mjs";

const runEventAttachment = ({ attach, eventName, log, isAttachmentErrorMarked }) => {
  try {
    attach();
    return true;
  } catch (error) {
    reportEventAttachmentFailure({ error, eventName, log, isAttachmentErrorMarked });
    return false;
  }
};

export default runEventAttachment;
