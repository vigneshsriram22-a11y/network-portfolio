(() => {
  const description = {
    beacon: "Orchestrates Ansible jobs through AWX. Use an inventory and job templates to collect state, review change results, and confirm post-change checks.",
    atlas: "Aggregates the access switches. Compare allowed VLANs and link aggregation state across both ends before testing reachability between segments.",
    relay: "Connects wired clients on the Ruckus access switch. Verify access VLAN membership and follow the tagged uplink to Atlas.",
    probe: "Connects clients on the Aruba access switch. Use a healthy client path here as a reference when troubleshooting the other branch.",
    "cisco-probe": "Connects the working staff branch on a Cisco Catalyst access switch. Check the access VLAN, allowed VLANs on the uplink, and gateway reachability before comparing with the Ruckus branch.",
  };

  const map = document.querySelector(".topology__map");
  const detail = document.querySelector("#topology-detail");
  if (!map || !detail) return;

  const nodes = [...map.querySelectorAll("[data-device]")];
  const role = detail.querySelector("[data-topology-role]");
  const name = detail.querySelector("[data-topology-name]");
  const summary = detail.querySelector("[data-topology-description]");

  for (const node of nodes) {
    node.addEventListener("click", () => {
      if (node.getAttribute("aria-pressed") === "true") return;

      for (const device of nodes) {
        device.setAttribute("aria-pressed", String(device === node));
      }

      role.textContent = node.querySelector(".topology__kind").textContent;
      name.textContent = node.querySelector(".topology__name").textContent;
      summary.textContent = description[node.dataset.device];
    });
  }
})();
