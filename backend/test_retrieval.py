from rag.retrieval.retriever import PolicyRetriever


def main():
    retriever = PolicyRetriever()

    query = "Apa fungsi APBN dalam kebijakan fiskal Indonesia?"

    results = retriever.retrieve(query, top_k=5)

    print(f"Query: {query}")
    print(f"Total hasil: {len(results)}")
    print("=" * 80)

    for index, item in enumerate(results, start=1):
        print(f"\nHASIL {index}")
        print(f"Score      : {item['score']}")
        print(f"Judul      : {item['title']}")
        print(f"Institusi  : {item['institution']}")
        print(f"Tahun      : {item['year']}")
        print(f"Halaman    : {item['page']}")
        print(f"Chunk      : {item['chunk_index']}")
        print("-" * 80)
        print(item["text"][:1000])
        print("-" * 80)


if __name__ == "__main__":
    main()