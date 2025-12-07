const setAdmStatus = (status: boolean) => {
    localStorage.setItem("status", JSON.stringify(status));
}
export default setAdmStatus;