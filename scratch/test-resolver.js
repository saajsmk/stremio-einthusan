const sources = require('../sources');
require('dotenv').config();

(async () => {
    // If the credentials are set, login
    if (process.env.LOGIN_EMAIL && process.env.LOGIN_PASSWORD) {
        console.log("Logging in...");
        try {
            await sources.initializeClientWithSession();
            console.log("Login success.");
        } catch (e) {
            console.error("Login failed:", e.message);
        }
    } else {
        console.log("No credentials found in env. Running anonymous.");
    }

    try {
        console.log("Fetching a sample movie stream...");
        // Let's search for a movie first to get a valid ID
        const searchResults = await sources.search('hindi', 'Pathaan');
        
        if (searchResults && searchResults.length > 0) {
            const firstMovie = searchResults[0];
            console.log(`Found movie: ${firstMovie.name} (${firstMovie.releaseInfo}) with ID: ${firstMovie.id}`);
            
            const streamResult = await sources.stream(firstMovie.id, 'hindi');
            console.log("Stream result:", JSON.stringify(streamResult, null, 2));
        } else {
            console.log("No search results found to test streaming.");
        }
    } catch (err) {
        console.error("Error running test:", err);
    }
})();
