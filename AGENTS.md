# Agents

Load any dagger skill you have available.

## Primatives

* Any service that you run should be a `Service`
* Any yes/no check should be a `Check` taking advantage of collections when there are multiple tests.
* Any fixer, formatter, or other code changer should be a `Generator`

## Style

The aim is to make the modules look like the ones from the offical dagger repositories - without repeating what they have already implemented.

Take advantage of Caches where appropriate. Utilise the primitives available to you where. 

## Testing

* Write tests for the modules
