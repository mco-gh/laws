const button = (page, name) => page.getByRole('button', { name, exact: true });
/** One law. Its name is the line you click to open it. */
const law = (page, name) => page.getByRole('group').filter({ has: page.getByRole('heading', { name, exact: true }) });
/** The names of the laws on show. */
const laws = (page) => page.locator('#laws').getByRole('heading', { level: 4 }).filter({ visible: true });

module.exports = { button, law, laws };
