import codecs
reader = codecs.getincrementaldecoder("utf-8")()
print(repr(reader.decode(bytes([195]))))
print(repr(reader.decode(bytes([169]))))
print(repr(reader.decode(b"", final=True)))
