WITH listings AS (

    SELECT
        listing_id,
        listing_name,
        room_type,
        minimum_nights,
        host_id,
        price,
        created_at,
        updated_at
    FROM {{ ref('dim_listings_cleansed') }}

),
hosts AS (

    SELECT
        host_id,
        host_name,
        is_superhost,
        created_at,
        updated_at
    FROM {{ ref('dim_hosts_cleansed') }}

)

SELECT
    listings.listing_id,
    listings.listing_name,
    listings.room_type,
    listings.minimum_nights,
    listings.price,
    listings.host_id,
    hosts.host_name,
    hosts.is_superhost AS host_is_superhost,
    listings.created_at,
    GREATEST(listings.updated_at, hosts.updated_at) AS updated_at
FROM listings
LEFT JOIN hosts
    ON hosts.host_id = listings.host_id
