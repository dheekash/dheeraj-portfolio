/* The toolset in the order data moves through a platform, then what runs
   alongside it. Every item is from the résumé or a case study. */
export const layers = [
  { tag: "Ingest", line: "Move data from source systems, in batches and streams.", items: ["Azure Data Factory", "Dataflows Gen2", "Apache Airflow", "Apache Kafka"] },
  { tag: "Store", line: "Land it in lakehouses and warehouses.", items: ["Microsoft Fabric", "OneLake", "Delta Lake", "Snowflake", "Databricks", "Azure Synapse", "AWS"] },
  { tag: "Transform", line: "Clean and shape it into tested models.", items: ["SQL", "dbt", "SQLMesh", "PySpark", "Python"] },
  { tag: "Model", line: "Define each number once, with access rules.", items: ["DAX", "Star schema", "Direct Lake", "Row- and object-level security", "Power Query"] },
  { tag: "Visualise", line: "Show what changed, in a consistent notation.", items: ["Power BI", "IBCS", "Excel"] },
];

export const alongside = [
  { tag: "Machine learning", items: ["MLflow", "scikit-learn"] },
  { tag: "Delivery", items: ["Medallion architecture", "Git", "Azure DevOps", "CI/CD", "Requirements gathering", "UAT", "Agile/Scrum", "Stakeholder management"] },
];
