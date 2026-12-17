import React, { useEffect, useState } from 'react';
import { Link, useHistory } from 'react-router-dom';
import 'font-awesome/css/font-awesome.min.css';
import { useCookies } from 'react-cookie';
import axios from "axios";
import {
    CButton,
    CCard,
    CCardBody,
    CCardHeader,
    CCol,
    CModal,
    CModalBody,
    CTextarea,
    CModalHeader,
    CModalTitle,
    CInput,
    CForm,
    CSelect,
    CRow,
    CLabel,
    CFormGroup
} from '@coreui/react'
import { toast } from 'react-toastify';
import Select from 'react-select';

const MemTransferModal = (props) => {

    const [primary, setPrimary] = useState(false);
    const [warnings, setWarnings] = useState({
        warning: ""
    });

    const [errors, setErrors] = useState({});

    const [cookies, setCookies, removeCookie] = useCookies(['admin']);
    const config = {
        headers: {
            unique_code: cookies.unique_code,
        }
    };

    const [Show, setShow] = useState(false);

    const handleShow = (e) => {
        e.preventDefault();
        setPrimary(!primary)
        setShow(true);
        //GetDropDown();
    }

    const [disablebuttont, setDisableButtonT] = useState(false);

    const [ToTransfer, setToTransfer] = useState({
        from_member_id: "",
        to_member_mobile_number: "",
        transfer_reason: "",
        package_amount: "",
        logged_in_user_id: ""
    });

    const {
        from_member_id,
        to_member_mobile_number,
        transfer_reason,
        package_amount,
        logged_in_user_id
    } = ToTransfer;

    const OnInputChange = (e) => {
        if (!e.target.validity.patternMismatch) {
            console.log(e.target.value);
            setToTransfer({ ...ToTransfer, [e.target.name]: e.target.value });
        }
        else {
            toast.warn("Enter only Integer Numbers");
        }
    }

    const OnInputChangeReason = (e) => {
        console.log(e.target.value);
        setToTransfer({ ...ToTransfer, [e.target.name]: e.target.value });
    }

    const OnInputChangeAmount = (e) => {
        if (!e.target.validity.patternMismatch) {
            console.log(e.target.value);
            setToTransfer({ ...ToTransfer, [e.target.name]: e.target.value });
        }
        else {
            toast.warn("Enter only Integer or Decimal Numbers");
        }
    }

    const [MemberList, setMemberList] = useState([]);
    const GetDropDown = async () => {
        await axios.post(process.env.REACT_APP_API + "GetDropDown", {
            dropdown_list: [
                { "dropdown_type": "DD_MEMBER", "dropdown_filter": "" },
            ]
        }, config).then(response => {
            console.log(response);
            if (response.data.drop_down_list != null) {
                for (let d = 0; d < response.data.drop_down_list.length; d++) {
                    var dd_list = response.data.drop_down_list[d];
                    //console.log("dd_list" + dd_list);

                    if (dd_list.each_drop_down_list != null && dd_list.dropdown_type === "DD_MEMBER") {
                        let ddlist = [];
                        for (let sd = 0; sd < dd_list.each_drop_down_list.length; sd++) {
                            ddlist.push({ "value": dd_list.each_drop_down_list[sd].dd_id, "label": dd_list.each_drop_down_list[sd].dd_name })
                        }
                        setMemberList(ddlist);
                    }

                }
            }
        }).catch(error => {
            console.log(error);
        })
    }

    const onChangeMemdropdown = (e) => {
        console.warn(e.value);//here i will get the specific selected value
        console.warn(e.label);
        //setToTransfer({ ...ToTransfer, ["mem_wc_map_member_id"]: e.value });
    }

    const onSubmitToMemTransfer = async (e) => {
        e.preventDefault();
        setDisableButtonT(true);
        document.getElementById("img_gif_loading_btnt").style.display = "block";
        await axios.post(process.env.REACT_APP_API + "MemberTransfer", {
            "from_member_id": props.memid,
            "to_member_mobile_number": to_member_mobile_number,
            "transfer_reason": transfer_reason,
            "package_amount": package_amount,
            "logged_in_user_id": cookies.user_id
        }, config).then(response => {
            console.log(response);
            if (response.data.is_success) {
                toast.success(response.data.msg);
                setWarnings({ ["warning"]: "" });
                setDisableButtonT(false);
                document.getElementById("img_gif_loading_btnT").style.display = "none";
                window.location.reload(true);
            }
            else {
                setWarnings({ ["warning"]: response.data.msg });
                setDisableButtonT(false);
                document.getElementById("img_gif_loading_btnT").style.display = "none";
            }
        }).catch(
            error => {
                console.log(error);
                //alert(error.message);
                setDisableButtonT(false);
                document.getElementById("img_gif_loading_btnT").style.display = "none";
            })
    }

    return (
        <CRow>
            <CCol>
                {/* <button class='btn btn-sm btn-outline-warning width100' onClick={(e) => handleShow(e)}>Diet Chart</button> */}
                <CButton className=' btn btn-sm bgcolor white width100' style={{ fontSize: "13px" }} onClick={(e) => handleShow(e)}>
                    To Transfer
                </CButton>
                {/* <div style={{ height: "45px", width: "40px", backgroundColor: "#EEEBF4", borderRadius: "10px", textAlign: "center", marginLeft: "3px", paddingTop: "1px", border: "1px solid gray", }} onClick={(e) => handleShow(e)}>
                    <div style={{ height: "15px", width: "25px", backgroundColor: "#3D1F9B", borderRadius: "3px", fontSize: "10px", color: "white", textAlign: "center", marginLeft: "8px", marginTop: "8px", paddingTop: "0px" }}>{props.week_name}</div>

                    {props.workout_count}
                </div> */}
                {/* <div style={{ height: "15px", width: "25px", backgroundColor: "#3D1F9B", borderRadius: "3px", fontSize: "10px", color: "white", textAlign: "center", marginLeft: "8px", marginTop: "8px" }} onClick={(e) => handleShow(e)} >{props.week_name}</div> */}
                <CModal
                    style={{}}

                    show={primary}
                    onClose={() => setPrimary(!primary)}
                    color="blue"
                    size="md"
                >
                    {/* <CModalHeader closeButton> */}
                    <CModalHeader style={{ backgroundColor: "#3b3f4b", borderColor: "#3b3f4b" }}>

                        <CModalTitle className=" white mt-2"><h4>To Transfer</h4></CModalTitle>
                        <CButton className="btn  white" onClick={() => setPrimary(!primary)}>
                            <h5><i className=" fa fa-close" aria-hidden="true"
                            ></i></h5>
                        </CButton>
                    </CModalHeader>
                    <CModalBody>
                        <CForm onSubmit={(e) => onSubmitToMemTransfer(e)}>
                            <CRow>
                                <CCol xs="12" sm="6" md="6" lg="6">
                                    <CFormGroup>
                                        <CLabel>To Member Contact Num</CLabel><span className="red">*</span>
                                        <CInput type='text' required
                                            placeholder='To Mem Contact Num'
                                            name='to_member_mobile_number'
                                            maxLength={10}
                                            pattern="^\d*(\d)?$"
                                            value={to_member_mobile_number}
                                            onChange={(e) => OnInputChange(e)}
                                        />
                                    </CFormGroup>
                                </CCol>

                                <CCol xs="12" sm="6" md="6" lg="6">
                                    <CFormGroup>
                                        <CLabel>Package Amount</CLabel><span className="red">*</span>
                                        <CInput type='text' required
                                            placeholder='Package Amount'
                                            name='package_amount'
                                            //maxLength={10}
                                            pattern="^\d*(\.\d{0,2})?$"
                                            value={package_amount}
                                            onChange={(e) => OnInputChangeAmount(e)}
                                        />
                                    </CFormGroup>
                                </CCol>

                                <CCol xs="12" sm="12" md="12" lg="12">
                                    <CFormGroup>
                                        <CLabel>Reason</CLabel><span className="red">*</span>
                                        <CTextarea type='text' Reason
                                            placeholder='Reason'
                                            name='transfer_reason'
                                            rows={3}
                                            //maxLength={10}
                                            //pattern="^\d*(\.\d{0,2})?$"
                                            value={transfer_reason}
                                            onChange={(e) => OnInputChangeReason(e)}
                                        />
                                    </CFormGroup>
                                </CCol>
                            </CRow>
                            <CRow>
                                <CCol xs="12" sm="4" md="4" lg="4"></CCol>
                                <CCol xs="12" sm="4" md="4" lg="4">
                                    <div className="bgcolor mb-1" style={{ borderRadius: "5px" }}>
                                        <CButton type="submit" disabled={disablebuttont} style={{ width: "100%", color: "white", fontWeight: "50%", fontSize: "15px" }} >Transfer</CButton>
                                        <img id="img_gif_loading_btn4" src={process.env.PUBLIC_URL + '/avatars/gif_loading.gif'} style={{ width: "20px", marginTop: "-26px", float: "right", marginRight: "10px", display: "none" }} />
                                    </div>
                                    {warnings.warning && <p style={{ color: "red" }}>{warnings.warning}</p>}
                                </CCol>
                            </CRow>
                        </CForm>
                    </CModalBody>
                </CModal>
            </CCol>
        </CRow>
    )
}
export default MemTransferModal;