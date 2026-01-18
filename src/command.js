import yargs from 'yargs';
import { hideBin } from 'yargs/helpers';
const argv = yargs(hideBin(process.argv))
    .command(
        'new <note>',
        'Create a new note',
        yargs => {
            return yargs.positional(
                'note',
                {
                    type: "string",
                    description: "The text of the created note by the user."
                })
        },
        (argv) => {
            console.log(argv.note)
        }
    )
    .options(
        'tags', {
        alias: 't',
        type: 'string',
        description: 'tags to add to the note'
    }
    )
    .command(
        'all',
        'get all notes',
        () => { },
        (args) => { }
    )
    .command(
        'find <filter>',
        'Find the notes based on the fitler',
        yargs => {
            return yargs.positional(
                'filter',
                {
                    type: 'string',
                    description: 'Enter the filter that you want to search the notes for.'
                }
            )
        }

    )
    .command(
        'remove <id>',
        'Delete the note from the list',
        yargs => {
            return yargs.positional(
                'id',
                {
                    type: 'int',
                    description: 'Enter the int id of the note that you would like to delete.'

                }
            )
        }
    )
    .demandCommand(1).parse()

