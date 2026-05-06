-- test: fail if any review_date is earlier than its listing's created_at
with reviews as (
    select
        r.listing_id,
        r.review_date,
        l.created_at
    from {{ ref('fct_reviews') }} as r
    left join {{ ref('dim_listings_cleansed') }} as l
        on r.listing_id = l.listing_id
)

select *
from reviews
where
    review_date < created_at
    or review_date is null
    or created_at is null