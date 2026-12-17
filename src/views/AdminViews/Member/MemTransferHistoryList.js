import { CForm, CInput, CLabel, CButton, CCol, CRow, CFormGroup, CSelect, CTextarea, CCard, CCallout, CCardHeader, CCardBody, } from '@coreui/react';
import React, { useState, useEffect } from 'react';
import '../../../scss/_custom.scss';
import 'font-awesome/css/font-awesome.min.css';
import axios from 'axios';
import { post } from 'axios';
import { useCookies } from 'react-cookie';
import { toast } from 'react-toastify';
import { useHistory } from 'react-router';
import Select from 'react-select';
import { Link } from 'react-router-dom';
import { CButtonGroup, CCardFooter, CProgress, } from '@coreui/react-pro';
import { CTable, CTableRow, CAvatar, CTableHead, CTableDataCell, CTableHeaderCell, CTableBody } from '@coreui/react-pro';
import { CChartLine } from '@coreui/react-chartjs'
import { getStyle, hexToRgba } from '@coreui/utils'
import CIcon from '@coreui/icons-react'
import * as icon from '@coreui/icons';
import {
    cibCcAmex, cilCheckCircle, cibCcApplePay, cibCcMastercard, cibCcPaypal, cibCcStripe, cibCcVisa, cibGoogle, cibFacebook, cibLinkedin,
    cifBr, cifEs, cifFr, cifIn, cifPl, cifUs, cibTwitter, cilCloudDownload, cilPeople, cilUser, cilUserFemale,
} from '@coreui/icons'
import * as AppConstants from '../AppConstants';
import Notification from '../Modals/NotificationAltertModal';

const MemberTransHisList = (props) => {

    const [cookies, setCookies, removeCookie] = useCookies(['admin']);

    const config = {
        headers: {
            unique_code: cookies.unique_code,
        }
    };

    const [disablebutton, setDisableButton] = useState(false);
    const [warnings, setWarnings] = useState({
        warning: ""
    });


    const [ListInput, setListInput] = useState({
        from_date: "",
        to_date: "",
    });

    const {
        from_date,
        to_date,
    } = ListInput

    const OnInputChange = (e) => {
        console.log(e.target.value);
        setListInput({ ...ListInput, [e.target.name]: e.target.value });
        setMemberTransHisList([]);//PASSING EMPTY ARRAY
    }

    useEffect(() => {
        if (ListInput.from_date === "" && ListInput.to_date === "") {
            var todaysdate = new Date();
            var today_date = todaysdate.getFullYear() + "-" + ("0" + (todaysdate.getMonth() + 1)).slice(-2) + "-" + ("01");
            var todays_date = todaysdate.getFullYear() + "-" + ("0" + (todaysdate.getMonth() + 1)).slice(-2) + "-" + ("0" + (todaysdate.getDate())).slice(-2);
            setListInput({ ...ListInput, ["from_date"]: today_date, ["to_date"]: todays_date });
            //console.log(todays_date);
        }
    }, [ListInput.from_date === ""], [ListInput.to_date === ""]);

    const [search_text1, setSearchText] = useState({
        search_text: ""
    });
    const { search_text } = search_text1;

    const [currentsize, setCurrentSize] = useState(0);
    const [list_count, setListCount] = useState(0);

    useEffect(() => {
        console.log("search_text: " + search_text)
        if (search_text) {
            const delayDebounceFn = setTimeout(() => {
                console.log("search_text:- " + search_text)
                LoadAllMemberTransHisList();
                // Send Axios request here
            }, 1000)
            return () => clearTimeout(delayDebounceFn)
        }
    }, [search_text])

    const OnInputChangeSearch = (e) => {
        console.log("target");
        console.warn(e.target.value);
        if (e.target.value === "") {
            setSearchText({ ...search_text1, [e.target.name]: "" });
        } else {
            setSearchText({ ...search_text1, [e.target.name]: e.target.value });

        }
        setMemberTransHisList([]);
    }

    const [loadmorebtndisabled, setLoadMoreBtnDisabled] = useState(false);
    const [loadallbtndisabled, setLoadAllBtnDisabled] = useState(false);

    const [MemberTransHisList, setMemberTransHisList] = useState([])

    const LoadMemberTransHisList = async (e) => {
        e.preventDefault();
        setWarnings({ ["warning"]: "" });
        setDisableButton(true);
        document.getElementById("img_gif_loading_btn").style.display = "block";
        if (currentsize != 0 && (currentsize >= list_count)) {
            setLoadAllBtnDisabled(true);
            setLoadMoreBtnDisabled(true);
            //setLoading(false);
            setDisableButton(false);
            document.getElementById("img_gif_loading_btn").style.display = "none";
            return
        }

        var list = {};
        list["from_date"] = from_date;
        list["to_date"] = to_date;
        list["search_text"] = search_text;
        list["list_limit"] = 50;
        list["current_size"] = 0;

        await axios.post(process.env.REACT_APP_API + "MemberTransferHistoryList", list, config).then(response => {
            console.log(response);
            if (response.data.is_success) {
                setWarnings({ ["warning"]: "" });
                setDisableButton(false);
                document.getElementById("img_gif_loading_btn").style.display = "none";
                var SalesList = [], CreatedAt, PayableDate;
                if (response.data.member_transfer_history_list !== null) {
                    setMemberTransHisList(response.data.member_transfer_history_list);
                }

                if (response.data.member_transfer_history_list != null) {
                    var sale_current_size = currentsize + response.data.member_transfer_history_list.length;
                    console.log("currentsize" + sale_current_size);
                    setCurrentSize(sale_current_size);

                    var finalList = MemberTransHisList.concat(response.data.member_transfer_history_list);
                    console.log("final list" + finalList);
                    setMemberTransHisList(finalList);

                    var _list_count = response.data.list_count;
                    setListCount(_list_count);
                }

            }
            else {
                toast.error(response.data.msg);
                setWarnings({ ["warning"]: response.data.msg });
                setDisableButton(false);
                document.getElementById("img_gif_loading_btn").style.display = "none";
            }
        }).catch(
            error => {
                console.log(error);
                alert(error.message);
                setDisableButton(false);
                document.getElementById("img_gif_loading_btn").style.display = "none";
            })
    }

    const LoadAllMemberTransHisList = async (e) => {
        //e.preventDefault();
        setDisableButton(true);
        document.getElementById("img_gif_loading_btn").style.display = "block";
        var list = {};
        list["from_date"] = from_date;
        list["to_date"] = to_date;
        list["search_text"] = search_text;
        list["list_limit"] = list_count;
        await axios.post(process.env.REACT_APP_API + "MemberTransferHistoryList", list, config).then(response => {
            console.log(response);
            if (response.data.is_success) {
                // if (response.data.rfq_list) {
                //     setallpo(response.data.rfq_list)
                // }
                if (response.data.member_transfer_history_list != null) {
                    setMemberTransHisList(response.data.member_transfer_history_list);
                    setCurrentSize(response.data.member_transfer_history_list.length);
                    setLoadMoreBtnDisabled(true);
                    setLoadAllBtnDisabled(true);
                }
                else {
                    setMemberTransHisList([]);
                }
                setWarnings({ ["warning"]: "" });
                setDisableButton(false);
                document.getElementById("img_gif_loading_btn").style.display = "none";
            }
            else {
                setMemberTransHisList([]);
                setWarnings({ ["warning"]: response.data.msg });
                setDisableButton(false);
                document.getElementById("img_gif_loading_btn").style.display = "none";
            }
        }).catch(
            error => {
                console.log(error);
                setDisableButton(false);
                document.getElementById("img_gif_loading_btn").style.display = "none";
            })
    }

    return (
        <>
            {cookies.allowed_features.includes(AppConstants.ALLOWED_FEATURE_MEM_TRANSFER_HISTORY_LIST) ?
                <div style={{ paddingRight: "30px", paddingLeft: "30px", paddingTop: "20px" }}>
                    <CRow>
                        <CCol xs="12" sm="12" ms="12" lg="12">
                            <CCard style={{ borderRadius: "20px" }}>
                                <CCardBody>
                                    <h4>Member Transfer History List</h4>
                                    <hr className="bgcolor" style={{ height: "2px" }} />
                                    <CRow>
                                        <CCol xs="12" sm="2" md="2" lg="2">
                                            <CFormGroup>
                                                <CLabel>From Date</CLabel><span className="red">*</span>
                                                <CInput type='date' placeholder='Enter From Date'
                                                    name='from_date'
                                                    value={from_date}
                                                    onChange={(e) => OnInputChange(e)}
                                                />
                                            </CFormGroup>
                                        </CCol>

                                        <CCol xs="12" sm="2" md="2" lg="2">
                                            <CFormGroup>
                                                <CLabel>To Date</CLabel><span className="red">*</span>
                                                <CInput type='date' placeholder='Enter To Date'
                                                    name='to_date'
                                                    value={to_date}
                                                    onChange={(e) => OnInputChange(e)}
                                                />
                                            </CFormGroup>
                                        </CCol>
                                        <CCol xs="12" sm="2" md="2" lg="2" className="mt-2">
                                            <div className="bgcolor mt-3" style={{ borderRadius: "5px" }}>
                                                <CButton type="submit"
                                                    onClick={(e) => LoadMemberTransHisList(e)}
                                                    disabled={disablebutton} style={{ width: "100%", color: "white", fontWeight: "50%", fontSize: "15px" }} >Generate</CButton>
                                                <img id="img_gif_loading_btn" src={process.env.PUBLIC_URL + '/avatars/gif_loading.gif'} style={{ width: "20px", marginTop: "-26px", float: "right", marginRight: "10px", display: "none" }} />
                                            </div>
                                            {warnings.warning && <p style={{ color: "red" }}>{warnings.warning}</p>}
                                        </CCol>
                                    </CRow>
                                    <hr className="bgcolor" style={{ height: "1px" }} />
                                    <CRow>
                                        <CCol xs="12" sm="4" md="4" lg="4" className="mt-2 pt-1">
                                            <CFormGroup>
                                                <div class="inner-addon right-addon">
                                                    <i class="fa fa-search"></i>
                                                    <CInput type="text" style={{ borderRadius: "20px" }}
                                                        placeholder="Search Here..."
                                                        name="search_text"
                                                        value={search_text}
                                                        onChange={(e) => OnInputChangeSearch(e)}
                                                    >
                                                    </CInput>
                                                </div>
                                            </CFormGroup>
                                        </CCol>
                                        <CCol xs="12" sm="12" md="12" lg="12">
                                            <div className=" my-table table-responsive width100 mt-1">
                                                <table className='table table-bordered-less table-sm width100'>
                                                    <thead>
                                                        <tr>
                                                            <th>#</th>
                                                            <th>From Member</th>
                                                            <th>To Member</th>
                                                            <th>Reason</th>
                                                            <th>Amount</th>
                                                            <th>Trans At</th>
                                                            <th>Details</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {MemberTransHisList.map((List, index) => (
                                                            <tr key={index}>
                                                                <td>{index + 1}</td>
                                                                <td>{List.from_member_name}</td>
                                                                <td>{List.to_member_name}</td>
                                                                <td>{List.transfer_reason}</td>
                                                                <td>{List.transfer_amount}</td>
                                                                <td>{List.transfer_created_at !== null ? List.transfer_created_at.substring(0, 10).split('-').reverse().join('-') : List.transfer_created_at}</td>
                                                                <td>
                                                                    <Link to={`/member-details?memid=${List.transfer_to_member_id}`}
                                                                        className="btn btn-sm bgcolor white" style={{ paddingLeft: "4px", textAlign: "center" }}>
                                                                        Details
                                                                    </Link>
                                                                </td>
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </table>
                                            </div>
                                        </CCol>
                                    </CRow>
                                    <CRow>
                                        <CCol xs="12" sm="8" md="8" lg="8" className="mt-2">
                                        </CCol>
                                        <CCol xs="12" sm="2" md="2" lg="2" className="mt-2">
                                            <div className="mt-3  bgcolor " style={{ borderRadius: "5px" }}>
                                                <CButton type="submit"
                                                    className="btn-sm"
                                                    onClick={(e) => LoadMemberTransHisList(e)} style={{ width: "100%", color: "white" }} disabled={loadmorebtndisabled} >Load More</CButton>
                                                {/* <img id="img_gif_loading_btnlm" src={process.env.PUBLIC_URL + '/avatars/gif_loading.gif'} style={{ width: "20px", marginTop: "-26px", float: "right", marginRight: "10px", display: "none" }} /> */}
                                            </div>

                                        </CCol>
                                        <CCol xs="12" sm="2" md="2" lg="2" className="mt-2">
                                            <div className="mt-3 bgcolor" style={{ borderRadius: "5px" }}>
                                                <CButton

                                                    className="btn-sm"
                                                    onClick={() => LoadAllMemberTransHisList()}
                                                    style={{ width: "100%", color: "white" }} disabled={loadallbtndisabled}>Load All</CButton>
                                                {/* <img id="img_gif_loading_btnla" src={process.env.PUBLIC_URL + '/avatars/gif_loading.gif'} style={{ width: "20px", marginTop: "-26px", float: "right", marginRight: "10px", display: "none" }} /> */}
                                            </div>


                                            {/* <CButton type="submit" style={{width:"100%",color:"white"}} onClick={(e)=>ProductionRouteCardLists(e)} className="mt-4  bgcyan white width100">Generate</CButton> */}


                                        </CCol>
                                    </CRow>
                                </CCardBody>
                            </CCard>
                        </CCol>
                    </CRow>
                </div>
                :
                <Notification />
            }
        </>
    )
}
export default MemberTransHisList;