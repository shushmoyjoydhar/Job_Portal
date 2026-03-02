const getTimeLabel = (days) => {

    if (days === 0) return "Today";
    if (days < 30) return `${days} days ago`;
    if (days < 365) return `${Math.floor(days / 30)} month ago`;

  return `${Math.floor(days / 365)} year ago`;
};

const daysAgoFunction = (mongodbTime) => {
    const createdAt = new Date(mongodbTime);
    const currentTime = new Date();
    const timeDifference = currentTime - createdAt;
    return Math.floor(timeDifference/(1000*24*60*60));
}

export {
    daysAgoFunction,
    getTimeLabel
}