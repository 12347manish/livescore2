class Cache {
    constructor(ttl) {
        this.ttl = ttl;
        this.cache = new Map();
    }

    set(key, value) {
        const expire = Date.now() + this.ttl;
        this.cache.set(key, { value, expire });
    }

    get(key) {
        const cachedItem = this.cache.get(key);
        if (!cachedItem) return null;
        const { value, expire } = cachedItem;
        if (Date.now() > expire) {
            this.cache.delete(key);
            return null;
        }
        return value;
    }

    clear() {
        this.cache.clear();
    }
}

// Example Usage:
// const cache = new Cache(10000); // 10 seconds TTL
// cache.set('myKey', 'myValue');
// console.log(cache.get('myKey')); // 'myValue'
// setTimeout(() => console.log(cache.get('myKey')), 11000); // null
