const categorizeTask = (title) => {

    const text = title.toLowerCase();

    if(
        text.includes("meeting") ||
        text.includes("office") ||
        text.includes("project")
    ){
        return "Work";
    }

    if(
        text.includes("assignment") ||
        text.includes("study") ||
        text.includes("exam")
    ){
        return "Education";
    }

    if(
        text.includes("gym") ||
        text.includes("workout") ||
        text.includes("health")
    ){
        return "Health";
    }

    if(
        text.includes("shopping") ||
        text.includes("grocery") ||
        text.includes("family")
    ){
        return "Personal";
    }

    return "General";
};

module.exports = categorizeTask;