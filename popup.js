async function checkPage() {
  const status = document.getElementById("status");
  const list = document.getElementById("results");

  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    const [page] = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => document.body.innerText,
    });

    const found = findFinePrint(page.result || "");
    status.textContent = found.length
      ? `Found ${found.length} thing${found.length === 1 ? "" : "s"} to read closely`
      : "No common fine print found";

    for (const { label, sentence } of found) {
      const item = document.createElement("li");
      const title = document.createElement("strong");
      title.textContent = label;
      // textContent, not innerHTML, so a page can't inject code here.
      item.append(title, sentence);
      list.append(item);
    }
  } catch {
    status.textContent = "Chrome doesn't allow extensions to check this page.";
  }
}

checkPage();
