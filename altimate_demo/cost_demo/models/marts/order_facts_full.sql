{{ config(
  materialized='table',
  query_tag='demo_full_refresh'
) }}

SELECT 
  ORDER_ID,
  CUSTOMER_ID,
  ORDER_DATE,
  STATUS,
  TOTAL_PRICE
FROM {{ source('raw', 'orders') }}
