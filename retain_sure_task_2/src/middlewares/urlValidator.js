const isValidUrl = (url) => {
    const regex = /^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,6}(\/[a-z0-9-]*)*\/?$/i;
    return regex.test(url);
}

export default isValidUrl;