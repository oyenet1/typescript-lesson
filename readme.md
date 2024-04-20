# Learning typescript

### Steps

1. Install Nodejs
2. Install compiler

```sh
npm install typescript
#or
npm install -g typescript
```

to run the program make sure you are in the directory and run

```sh
tsc filename.ts
```
to compile the code

or you can use visual studio code runner.

to install the runner
```sh
npm install -g ts-node
```


Initialize a project with config file
```sh
tsc --init
```
uncomment and configure the rootDir and outDir

to run the project run `tsc` or `tsc --watch` to watch for changes. 

- To create a node watch for the programing type ` node --watch dist/filename`

