"use client";

import { message, Select } from 'antd';
import { useContext, useEffect, useRef, useState } from 'react';
// import baseURL from '../url.var';
import { getSecureItem } from '../secureStorage';
import { Switch } from 'antd';
import { SpinnerContext } from '../globals/context/spinner.var';
import { Modal } from 'antd';
import Form from 'react-bootstrap/Form';
import { ResfreshSidebarContext } from '../globals/context/refreshSidebar.var';
import './MenuAssign.css';
const MenuAssign = () => {

    const [role, setRole] = useState([]);
    const [roleId, setRoleId] = useState([]);
    const [menu, setMenu] = useState([]);
    const [open, setIsOpen] = useState(null);
    const [activeMenuIds, setActiveMenuIds] = useState([]);
    const globalSpinner = useContext(SpinnerContext);
    const sidebarCallToggle = useContext(ResfreshSidebarContext);

    const subjectRef1 = useRef();

    const mainDiv = {
        height: '30vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center'
    }

    const firstDiv = {
        width: '50%',
        height: '20rem',
        marginTop: '22rem',
    }

    const secondDiv = {
        background: 'WhiteSmoke ',
        minHeight: 'max-content',
        maxHeight: 'auto',
        width: '90%',
        borderRadius: '1rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '1rem',            // Add some padding
        // overflowY: 'auto'           // Make the entire div scrollable if content is too long
    }

    const buttonStyle = {
        background: 'linear-gradient(to right, #186020 , #288d40)',
        color: 'white',
        height: '3rem',
        fontWeight: "600",
        // width: '80%',
        padding: '1.5rem',
        border: 'none',
        borderRadius: '0.5rem',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: '1rem'
    }

    const fetchRole = async () => {
        try {
            const baseURL = `http://10.0.115.75:3003/`

            //globalSpinner.setSpinner(true);
            const response = await fetch(`${baseURL}role/${JSON.parse(getSecureItem('user')).object.id}`)

            const data = await response.json()
            console.log('fetchRole', data)

            if (data.code == 1) {
                setRole(data.object);
                //globalSpinner.setSpinner(true);
            } else if (data.code == 400) {
                setRole(data.object);
                //globalSpinner.setSpinner(true);
            }
        } catch (error) {
            message.error('Error fetching Roles');
            //globalSpinner.setSpinner(true);
        }
    };

    const AssignMenu = async (RoleId) => {
        try {
            const baseURL = `http://10.0.115.75:3003/`

            //globalSpinner.setSpinner(true);
            const response = await fetch(`${baseURL}role-assign/role_id/${RoleId}/${JSON.parse(getSecureItem('user')).object.id}`)

            const data = await response.json()
            console.log('AssignMenu', data)

            if (data.code == 200) {
                const activeIds = data.object.map(item => item.menu_id);
                console.log('activeIds', activeIds)
                setActiveMenuIds(activeIds);
                // //globalSpinner.setSpinner(true);

            } else if (data.code == 400) {
                setActiveMenuIds([]);
                //globalSpinner.setSpinner(true);
            }
        } catch (error) {
            message.error('Error assigning role ');
            //globalSpinner.setSpinner(true);
        }
    };

    const handleDropdownChange = async (selected) => {

        setRoleId(selected.value);
        try {
            const baseURL = `http://10.0.115.75:3003/`

            //globalSpinner.setSpinner(true);
            const response = await fetch(`${baseURL}role-assign/roleName/${selected.label}`)

            const data = await response.json()
            console.log('handleChange', data)

            if (data.code == 200) {
                AssignMenu(selected.value);
                setMenu(data.object);
                //globalSpinner.setSpinner(true);
            } else if (data.code == 400) {
                setMenu(data.object);
                //globalSpinner.setSpinner(true);
            }
        } catch (error) {
            message.error('Error fetching Menus');
            //globalSpinner.setSpinner(true);
        }
    };

    const handleSwitchToggle = async (checked, itemMenuId) => {
    try {
        const baseURL = `http://10.0.115.75:3003/`;

        const response = await fetch(`${baseURL}role-assign/assign`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                role_id: Number(roleId),
                menu_id: Number(itemMenuId),
                IsActive: checked ? 1 : 0
            })
        });

        const data = await response.json();

        if (data.code === 200) {
            if (checked) {
                setActiveMenuIds(prev => [...prev, Number(itemMenuId)]);
            } else {
                setActiveMenuIds(prev =>
                    prev.filter(id => id !== Number(itemMenuId))
                );
            }

            if (sidebarCallToggle?.setRefreshSidebarToggle) {
                sidebarCallToggle.setRefreshSidebarToggle(prev => !prev);
            }
        }

    } catch (error) {
        console.error(error);
        message.error('Error Switching Toggle');
    }
};

    // const handleCreateRole = async () => {

    //     const status = document.querySelector('input[name="status"]:checked')?.value;

    //     if (subjectRef1.current.value.length == 0) {
    //         message.error('Please fill Role Name')
    //         return
    //     }
    //     if (status.length == 0) {
    //         message.error('Please fill Status')
    //         return
    //     }

    //     try {
    //         const baseURL = `http://localhost:3003/`

    //         //globalSpinner.setSpinner(true);
    //         const response = await fetch(`${baseURL}role/create/1`, {
    //             method: 'POST',
    //             headers: {
    //                 'Content-Type': 'application/json',
    //             },
    //             body: JSON.stringify({
    //                 roleName: subjectRef1.current.value,
    //                 status: status,
    //             })
    //         })

    //         const data = await response.json()
    //         console.log('handleCreateRole', data)

    //         if (data.code == 1) {
    //             message.success(data.message);
    //             setIsOpen(false);
    //             fetchRole();
    //         } else if (data.code == 400) {
    //             message.error(data.message);
    //         }
    //     } catch (error) {
    //         message.error('Error Creating Role');
    //     }
    //     finally {
    //         //globalSpinner.setSpinner(true);
    //     }
    // };

    const handleCreateRole = async () => {
    // 1. Get status with a fallback to avoid .length error if nothing is checked
    const statusElement = document.querySelector('input[name="status"]:checked');
    const status = statusElement?.value;

    // 2. Validation
    if (!subjectRef1.current?.value) {
        message.error('Please fill Role Name');
        return;
    }
    if (!status) {
        message.error('Please select a Status');
        return;
    }

    try {
        const baseURL = `http://10.0.115.75:3003/`;
        const response = await fetch(`${baseURL}role/create/1`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                roleName: subjectRef1.current.value,
                status: status,
                type:"admin"
            })
        });

        const data = await response.json();

        if (data.code == 1) {
            message.success(data.message);
            setIsOpen(false);
            
            // OPTION 1: Refresh data via function (Faster UX)
            fetchRole(); 
            window.location.reload();
            // OPTION 2: Hard reload after a short delay (so user sees the success message)
            // setTimeout(() => window.location.reload(), 1000); 
            
        } else {
            message.error(data.message || 'Server error');
        }
    } catch (error) {
        console.error(error);
        message.error('Error Creating Role');
    }
};

    useEffect(() => {

        const fetchRole = async () => {
            try {
                const baseURL = `http://10.0.115.75:3003/`
                console.log(baseURL);

                //globalSpinner.setSpinner(true);
                const response = await fetch(`${baseURL}role/1`)
                console.log('response', response);

                const data = await response.json()
                console.log('fetchRole', data)

                if (data.code == 1) {
                    setRole(data.object);
                    //globalSpinner.setSpinner(true);
                } else if (data.code == 400) {
                    setRole(data.object);
                    //globalSpinner.setSpinner(true);
                }
            } catch (error) {
                message.error('Error fetching Roles');
                //globalSpinner.setSpinner(true);
            }
        };
        fetchRole();

    }, [])

    const OnChange = () => {
        setIsOpen(true);
    }

    const handleOk = () => {
        setIsOpen(false);
    };
    const handleCancel = () => {
        setIsOpen(false);
    };

    return (
        <>
            <Modal
                title="Add Role"
                closable={{ 'aria-label': 'Custom Close Button' }}
                open={open}
                onOk={handleOk}
                onCancel={handleCancel}
                footer={[
                    <button
                        key="create"
                        onClick={handleCreateRole}
                        style={{
                            backgroundColor: '#186020',
                            color: '#fff',
                            border: 'none',
                            borderRadius: '6px',
                            padding: '4px 15px',
                            fontSize: '14px',
                            fontWeight: '400',
                            cursor: 'pointer',
                            height: '32px',
                            lineHeight: '1.5715',
                            transition: 'all 0.2s',
                        }}
                    >
                        {globalSpinner.spinner ? "Loading..." : `Create Role`}
                        {/* Create Role */}
                    </button>
                ]}
            >
                <Form>
                    <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                        <Form.Label>Role Name</Form.Label>
                        <Form.Control
                            autoFocus
                            ref={subjectRef1}
                        />
                    </Form.Group>

                    <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                        <Form.Label>Status</Form.Label>
                        <div>
                            <Form.Check
                                inline
                                type="radio"
                                label="Active"
                                name="status"
                                value="Active"
                                id="status-active"
                                defaultChecked
                            />
                            <Form.Check
                                inline
                                type="radio"
                                label="Inactive"
                                name="status"
                                value="InActive"
                                id="status-inactive"
                            />
                        </div>
                    </Form.Group>
                </Form>
            </Modal>
            <div style={{
                ...mainDiv,
                background: 'linear-gradient(to right, #124d19 , #186020)',
                borderTopLeftRadius: "1rem",
                borderTopRightRadius: "1rem",
                marginTop: "0.5rem"
            }}>
                <div className='text-center' style={firstDiv}>
                    <h1 style={{ color: 'white' }}>
                        MENU ASSIGN
                    </h1>
                    <p style={{ color: 'white' }}>
                        Menu List Where you can assign Different Menus
                    </p>
                </div>
                <div style={secondDiv}>
                    <div className='d-flex justify-content-between w-100'>
                        <div>
                            <h3 style={{ color: '#186020' }}>
                                Menu Assign
                            </h3>
                            <p style={{ color: '#515557ff' }}>
                                Menu Info where you can assign
                            </p>
                        </div>
                        <div>
                            <button onClick={OnChange} style={buttonStyle}>
                                Create New Role
                            </button>
                        </div>
                    </div>
                    <Select
                        placeholder="Select Role"  // Change defaultValue to placeholder
                        style={{ width: '100%', marginBottom: '.5rem' }}
                        labelInValue // This makes onChange receive { value, label }
                        onChange={handleDropdownChange}
                        options={role.map(item => ({
                            value: item.role_id,
                            label: item.roleName
                        }))}
                    />
                    <div style={{ width: '100%', height: 'auto' }}>
                        {/* {menu.length > 0 && */}
                        <div>
                            <div className='d-flex justify-content-between mt-2 p-2' style={{ backgroundColor: 'lightgray' }}>
                                <span className='ms-1 fw-bold'>Menu Title</span>
                                <span className='me-1 fw-bold'>Assign/UnAssign</span>
                            </div>
                            <div style={{ height: "30vh", overflowY: "scroll" }}>
                                {menu.length ? menu.map((item) => (
                                    <div key={item.menu_id} className='d-flex justify-content-between mt-2' >
                                        <span>{item.title}</span>
                                        <div className="menu-assign-switch">
                                            <Switch
                                                checked={activeMenuIds.includes(item.menu_id)}
                                                onChange={(checked) => handleSwitchToggle(checked, item.menu_id)}
                                            />
                                        </div>

                                    </div>
                                )) : "No Data Found"}
                            </div>
                        </div>
                        {/* } */}
                    </div>
                </div>
            </div >
        </>
    )
}

export default MenuAssign