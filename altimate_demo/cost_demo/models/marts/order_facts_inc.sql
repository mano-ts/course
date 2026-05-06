{{ config(
  materialized='incremental',
  unique_key='ORDER_ID',
  on_schema_change='merge',
  query_tag='demo_incremental'
) }}

SELECT 
  ORDER_ID,
  CUSTOMER_ID,
  ORDER_DATE,
  STATUS,
  TOTAL_PRICE
FROM {{ source('raw', 'orders') }}

{% if is_incremental() %}
  WHERE ORDER_DATE > (SELECT MAX(ORDER_DATE) FROM {{ this }})
{% endif %}
