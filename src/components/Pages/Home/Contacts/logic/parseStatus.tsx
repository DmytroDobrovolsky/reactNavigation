const parseStatus = () => {
    const getStatus = localStorage.getItem("status");
    if (getStatus) {
        const parsedUStatus: boolean = JSON.parse(getStatus);
        return parsedUStatus;
    }
    else {
        return false;
    }
}
export default parseStatus;