import networkx as nx
import pandas as pd
from models.graph_cache import Cache

def normalize_col_name(name):
    return name.strip().lower().replace(" ", "_")

cache = Cache()

# Expected keys you want to support
EXPECTED_COLUMNS = {
    "index",
    "airline",
    "flight",
    "source_city",
    "departure_time",
    "stops",
    "arrival_time",
    "destination_city",
    "class",
    "duration",
    "days_left",
    "price",
}

def map_columns(dataset_columns):
    normalized_columns = {normalize_col_name(c): c for c in dataset_columns}
    mapped = {}

    for key in EXPECTED_COLUMNS:
        mapped[key] = normalized_columns.get(key, None)

    return mapped

def load_dataset(file_path):
    """
    Load dataset file (csv or xlsx), return DataFrame and column mapping
    """
    if file_path.endswith(".csv"):
        df = pd.read_csv(file_path)
    elif file_path.endswith((".xls", ".xlsx")):
        df = pd.read_excel(file_path)
    else:
        raise ValueError("Unsupported file format")

    col_map = map_columns(df.columns)
    return df, col_map

def build_graph(file_path):
    df, col_map = load_dataset(file_path)
    G = nx.DiGraph()

    for _, row in df.iterrows():
        source = row[col_map["source_city"]] if col_map["source_city"] else None
        destination = row[col_map["destination_city"]] if col_map["destination_city"] else None

        if not source or not destination:
            continue

        # Collect edge attributes safely
        edge_attrs = {}

        # Map and get all optional attributes if present
        for key in ["price", "duration", "airline", "departure_time", "arrival_time", "stops", "flight", "class", "days_left"]:
            col_name = col_map.get(key)
            if col_name:
                val = row[col_name]
                # For airlines, convert comma separated string to list
                if key == "airline" and isinstance(val, str):
                    val = [a.strip() for a in val.split(",") if a.strip()]
                edge_attrs[key] = val

        G.add_edge(source, destination, **edge_attrs)


    return G

def get_graph(file_path):
    G = build_graph(file_path)
    cache.graph = G


    return {
        "nodes": list(G.nodes),
        "edges": [
            {
                "source": u,
                "destination": v,
                **d,
            }
            for u, v, d in G.edges(data=True)
        ]
    }

def find_shortest_path(file_path, source, destination):
    G = build_graph(file_path)

    # G = cache.graph

    # Case insensitive matching of nodes
    node_map = {node.lower(): node for node in G.nodes}
    src = source.strip().lower()
    dst = destination.strip().lower()

    print(G.nodes)

    if src not in node_map or dst not in node_map:
        return {"error": "Invalid source or destination city"}

    src = node_map[src]
    dst = node_map[dst]

    try:
        path = nx.shortest_path(G, src, dst, weight="duration")  # or weight="price", "days_left", or "distance" if available
        total_duration = nx.shortest_path_length(G, src, dst, weight="duration")

        route_details = []
        for i in range(len(path) - 1):
            u, v = path[i], path[i+1]
            edge = G[u][v]

            route_details.append({
                "from": u,
                "to": v,
                **edge
            })

        return {
            "path": path,
            "total_duration": total_duration,
            "segments": route_details
        }
    except Exception:
        return {"error": "No route available between the specified cities."}
