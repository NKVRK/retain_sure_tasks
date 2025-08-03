export const urlMapping = {}; 

let lock = Promise.resolve();  // Initialize the lock with a resolved promise

// A function to get the lock and ensure atomicity
export const getLock = () => {
    return lock;
}

// Function to update the lock
export const setLock = () => {
    lock = new Promise(resolve => resolve());
}
