import reportEventAttachmentFailure from "./failure-reporting.mjs";

const runEventAttachment = ({ attach, eventName, log, attachmentError }) => {
  try {
    attach();
    return true;
  } catch (error) {
    reportEventAttachmentFailure({ error, eventName, log, attachmentError });
    return false;
  }
};

export default runEventAttachment;
