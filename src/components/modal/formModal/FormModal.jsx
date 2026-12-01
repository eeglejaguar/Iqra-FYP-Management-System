"use client";

import { Modal } from 'antd'

const FormModal = ({ zIndex, isModalOpen, handleCancel, children, modalName }) => {

    return (
        <Modal
            title={modalName}
            closable={{ 'aria-label': 'Custom Close Button' }}
            open={isModalOpen}
            onCancel={handleCancel}
            footer={null}
            zIndex={zIndex}
        >
            {children}
        </Modal>
    )
}

export default FormModal