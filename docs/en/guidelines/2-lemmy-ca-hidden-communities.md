---
outline: 2,4
---

# Hidden Communities on lemmy.ca

Some federated communities are marked as hidden on `lemmy.ca`. When a community
is hidden, the community and its posts / comments will not show up in default feeds such as `All` and `Local`, or in search results, except for those that have explicitly subscribed to the community.

This policy currently applies to `lemmy.ca` only. We may extend a similar
approach to our other platforms in the future, in which case this page may be updated or moved.

::: info Why are communities hidden?

This feature exists to remove content that the average user might not want to see on primary feeds, and includes communities for adult content, testing, and automated repost feeds. By setting communities as hidden, users can make a deliberate choice to view the content and will not run into it unexpectedly.
:::

### How do I view the contents of a hidden community?

You need to **subscribe** to the community. Doing so will let you view the community, and the posts will start to appear in your subscribed feed.

### I want to make a change to the hidden community list

We are open to feedback on which communities should or should not be on this list. Please make a post in
[!main@lemmy.ca](https://lemmy.ca/c/main) or contact us at
`support@lemmy.ca`.

## Hidden Community List

<HiddenCommunitiesList
  listUrl="https://data.fedecan.ca/hidden-communities.txt"
  viewInstance="lemmy.ca"
  errorMessage="Couldn't load the community list. Please try again later. If this issue persists, please make a post about the issue in https://lemmy.ca/c/main"
/>
