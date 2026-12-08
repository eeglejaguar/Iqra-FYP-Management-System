"use client";

import { Modal } from "antd";
import "./formModal.css";

const FormModal = ({
  zIndex,
  isModalOpen,
  handleCancel,
  children,
  modalName,
}) => {
  return (
    <Modal
      title={modalName}
      open={isModalOpen}
      onCancel={handleCancel}
      footer={null}
      zIndex={zIndex}
      className="form-modal"
    >
      <div className="form-modal-body">
        {children}
      </div>
    </Modal>
  );
};

export default FormModal;
