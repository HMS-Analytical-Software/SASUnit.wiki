
##### Problems in internet explorer


Several problems with the project environment have been identified. Some of them only apply to MS IE, so it is recommended to use Firefox instead. For instance, the undo function in the editor is not available in IE. 


##### Search for tickets


Several searches have been defined, namely for milestones, ticket types and components. More searches can be defined by the project admin, but this will eventually become confusing because they are all being listed in the navigation bar. Also, definition of searches for tickets assigned to the currently logged in user is currently not possible. 

This can be solved by creating a search manually (search syntax is documented in the search interface) and put the resulting URL into the browser favorite list. 

For instance the following expression searches for [tickets assigned to me](https://sourceforge.net/p/sasunit/bugs/search/?q=%21status%3Arejected+%26%26+%21status%3Aclosed+%26%26+assigned_to_s%3Aamangold) and can be adapted for every developer:

    !status:rejected && !status:closed && assigned_to_s:amangold


##### Support for project environment


Support for the project environment can be found at [Forge Site Support](https://sourceforge.net/p/forge/site-support/). Documentation can also be found there but is still scanty and one always has to figure out what applies to the old SorceForge platform and what to the new one. 


\
Back to [Ticket Management Guidelines](Ticket%20Management%20Guidelines).