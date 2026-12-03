---
title: Address books
description: Share address books with the accounts that work on the same computers, with read only, read and write or full control, and let devices add themselves.
order: 4.6
icon: menu_book
related: /docs/getting-started/connect-a-client, /docs/console/saved-sign-in, /docs/people/users-and-roles
---

Every account has its own address book in the apps: the computers it saved,
with their tags, names and passwords. A shared address book is one more book
that several accounts see in their apps, for example all computers of a
customer for the people who look after that customer. **Address books**, under
**Devices** in the sidebar, makes them and decides who may see and change
them.

The apps show the shared books next to the account's own once someone signs
in to the app with their console account; see
[Connect a client](/docs/getting-started/connect-a-client). The computers in
a book are added and changed in the apps, not in the console.

![The Address books page with two shared books, and below the open book its details and its members with their access](shot:address-books)

## Who can do what

- Reading the page needs **View devices**, making a book **Edit devices**.
- The list shows the books the account owns or is a member of. Super admins,
  administrators, global admins and server admins see every book.
- The owner and members with **Full control** rename a book and change its
  members. Only the owner, and the admins above, delete it.

## Make a book and share it

1. Click **Add address book**.
2. Enter a **Name**, which the apps list the book under, and a **Note** if
   you want one; the apps show it with the book. "My address book" and
   "Legacy address book" are taken: the apps use them for each account's own
   book.
3. Save. You are the book's **Owner**, with full control.
4. Open the book in the list. Under **Members**, click **Add member**, pick an
   account and its access:

   | Access | What the member can do in the apps |
   |---|---|
   | **Read only** | See the book's computers and connect to them. |
   | **Read and write** | Also add, change and remove computers and tags. |
   | **Full control** | Also rename the book and change its members. |

The member finds the book in the app's list of address books at the next
refresh. **Remove** takes it away from them at their next refresh, and
**Delete** in the book's menu takes it away from everyone.

A member gets a computer's saved password from a shared book only with
**Connect to devices** and only for a computer the account may see. A
computer of the server that the account may not see doesn't show in the book
at all.

## Devices that add themselves

**Devices may add themselves** lets a computer put itself into the book when
it is installed. That works with RustDesk's preset address book options in a
custom client or install script: `preset-address-book-name` names this book,
and `preset-address-book-tag`, `preset-address-book-alias`,
`preset-address-book-note` and `preset-address-book-password` give the entry's
details. Leave the switch off unless you hand out such installers.

## From the command line

`neodesk address-books` lists, makes, changes and deletes the books and sets
their members; see the [command reference](/docs/command-line/reference).
