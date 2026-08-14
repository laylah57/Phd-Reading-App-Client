export interface UpdateReadingItemRequest {
  id: number;
  title: string;
  subtitle: string | null;
  year_published: number | null;
  authors: [
    {
      first_name: string | null;
      last_name: string;
    },
  ];
  tags:
    | [
        {
          name: string | null;
        },
      ]
    | [];
}
