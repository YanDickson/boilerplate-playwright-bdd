/**
 * Open the given URL
 * @param  {String}   type Type of navigation (full URL or path to append to base URL)
 * @param  {String}   page The full URL or path to navigate to
 */
export default async (
  { pages }: { pages: PageFixtures },
  type: "url" | "path",
  page: string,
) => {
  const pageObject = await pages["BasePage"];
  const url = type === "url" ? page : process.env.BASE_URL + page;
  await pageObject.navigateTo(url);
};
