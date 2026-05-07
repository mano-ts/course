{{
  config(
    materialized = 'table'
  )
}}

WITH fct_reviews AS (

    SELECT
        review_id,
        listing_id,
        review_date,
        reviewer_name,
        review_text,
        review_sentiment,
        TO_DATE(review_date) AS review_date_cast
    FROM {{ ref('fct_reviews') }}

),
full_moon_dates AS (

    SELECT
        full_moon_date,
        DATEADD(DAY, 1, full_moon_date) AS review_date_match
    FROM {{ ref('seed_full_moon_dates') }}

)

SELECT
    r.review_id,
    r.listing_id,
    r.review_date,
    r.reviewer_name,
    r.review_text,
    r.review_sentiment,
    r.review_date_cast,
    CASE
        WHEN fm.review_date_match IS NULL THEN 'not full moon'
        ELSE 'full moon'
    END AS is_full_moon
FROM fct_reviews r
LEFT JOIN full_moon_dates fm
    ON r.review_date_cast = fm.review_date_match
