const mongoose = require("mongoose");
const axios = require("axios");
const Listing = require("./models/listing");

const MONGO_URL = "mongodb://127.0.0.1:27017/wonderlust";

main()
    .then(() => {
        console.log("MongoDB Connected");
        updateListings();
    })
    .catch(err => console.log(err));

async function main() {
    await mongoose.connect(MONGO_URL);
}

async function updateListings() {

    // Sirf un listings ko lo jinke paas geometry nahi hai
    const listings = await Listing.find({
        geometry: { $exists: false }
    });

    console.log(`Found ${listings.length} listings to update.`);

    for (let listing of listings) {
        try {

            const response = await axios.get(
                "https://nominatim.openstreetmap.org/search",
                {
                    params: {
                        q: `${listing.location}, ${listing.country}`,
                        format: "json"
                    },
                    headers: {
                        "User-Agent": "WonderLust"
                    }
                }
            );

            if (response.data.length > 0) {

                listing.geometry = {
                    type: "Point",
                    coordinates: [
                        Number(response.data[0].lon),
                        Number(response.data[0].lat)
                    ]
                };

                await listing.save();

                console.log(`Updated: ${listing.title}`);

            } else {

                console.log(`Location not found: ${listing.title}`);

            }

            // 1 second delay (429 error se bachne ke liye)
            await new Promise(resolve => setTimeout(resolve, 1000));

        } catch (err) {
            console.log(`Error updating ${listing.title}: ${err.message}`);
        }
    }

    console.log("All Listings Updated");
    mongoose.connection.close();
}