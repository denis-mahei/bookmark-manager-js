const mainSection = document.getElementById("main-section");
const formSection = document.getElementById("form-section");
const addBookmarkBtn = document.getElementById("add-bookmark-button");
const categoryName = document.querySelector("form .category-name");
const dropdown = document.getElementById("category-dropdown");
const closeForm = document.getElementById("close-form-button");
const addBookmarkFormBtn = document.getElementById("add-bookmark-button-form");
const nameEl = document.getElementById("name");
const urlEl = document.getElementById("url");
const listSection = document.getElementById("bookmark-list-section");
const viewCategory = document.getElementById("view-category-button");
const viewCategoryName = document.querySelector(
  "#bookmark-list-section .category-name",
);
const categoryList = document.getElementById("category-list");
const closeList = document.getElementById("close-list-button");
const deleteBookmark = document.getElementById("delete-bookmark-button");

const getBookmarks = () => {
  const saved = localStorage.getItem("bookmarks");

  if (!saved) {
    return [];
  }

  try {
    const parsed = JSON.parse(saved);

    if (!Array.isArray(parsed)) {
      return [];
    }

    const isValid = parsed.every(
      (bookmark) =>
        bookmark !== null &&
        typeof bookmark === "object" &&
        !Array.isArray(bookmark) &&
        "name" in bookmark &&
        "category" in bookmark &&
        "url" in bookmark,
    );

    if (isValid) {
      return parsed;
    }

    return [];
  } catch (error) {
    return [];
  }
};
const displayOrCloseForm = () => {
  mainSection.classList.toggle("hidden");
  formSection.classList.toggle("hidden");
};
addBookmarkBtn.addEventListener("click", () => {
  categoryName.textContent = dropdown[dropdown.selectedIndex].textContent;
  displayOrCloseForm();
});

closeForm.addEventListener("click", displayOrCloseForm);

addBookmarkFormBtn.addEventListener("click", () => {
  const bookmarks = getBookmarks();

  if (nameEl.value.trim() !== "" && urlEl.value.trim() !== "") {
    const name = nameEl.value;
    const url = urlEl.value;
    const category = dropdown.value;

    const bookmark = {
      name,
      category,
      url,
    };

    bookmarks.push(bookmark);

    nameEl.value = "";
    urlEl.value = "";

    localStorage.setItem("bookmarks", JSON.stringify(bookmarks));

    displayOrCloseForm();
  }
});

const displayOrHideCategory = () => {
  mainSection.classList.toggle("hidden");
  listSection.classList.toggle("hidden");
};

closeList.addEventListener("click", displayOrHideCategory);

viewCategory.addEventListener("click", () => {
  viewCategoryName.textContent = dropdown[dropdown.selectedIndex].textContent;
  const bookmarks = getBookmarks();

  const filteredBookmarks = bookmarks.filter(
    (bookmark) => bookmark.category === dropdown.value,
  );

  categoryList.innerHTML = filteredBookmarks
    .map(
      (bookmark) => `
                <div>
                    <input type="radio" id="${bookmark.name}" name="bookmarks" value="${bookmark.name}">
                    <label for="${bookmark.name}"><a href="${bookmark.url}">${bookmark.name}</a></label>
                </div>
            `,
    )
    .join("");

  if (filteredBookmarks.length === 0) {
    categoryList.innerHTML = "<p>No Bookmarks Found</p>";
  }

  displayOrHideCategory();
});

const handleDelete = () => {
  const bookmarks = getBookmarks();
  const checked = document.querySelector('input[name="bookmarks"]:checked');
  const filteredBookmarks = bookmarks.filter(
    (bookmark) =>
      !(
        bookmark.name === checked.value && bookmark.category === dropdown.value
      ),
  );

  localStorage.setItem("bookmarks", JSON.stringify(filteredBookmarks));

  const currentCategoryBookmarks = filteredBookmarks.filter(
    (bookmark) => bookmark.category === dropdown.value,
  );

  if (currentCategoryBookmarks.length === 0) {
    categoryList.innerHTML = "<p>No Bookmarks Found</p>";
  } else {
    categoryList.innerHTML = currentCategoryBookmarks
      .map(
        (bookmark) => `
          <div>
            <input type="radio" id="${bookmark.name}" name="bookmarks" value="${bookmark.name}">
            <label for="${bookmark.name}"><a href="${bookmark.url}">${bookmark.name}</a></label>
          </div>
        `,
      )
      .join("");
  }
};

deleteBookmark.addEventListener("click", handleDelete);
