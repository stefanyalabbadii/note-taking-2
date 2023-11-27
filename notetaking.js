$(document).ready(function() {
  var noteCount = 0;

  $('#addNote').click(function() {
      noteCount++;
      var newNote = $('<div class="note" id="note' + noteCount + '" style="border: 1px solid grey; padding: 5px; margin-bottom: 5px;"></div>');
      newNote.append('<textarea>Write your note here...</textarea>');
      newNote.append('<button class="deleteNote">Delete</button>');
      newNote.append('<button class="markImportant">Mark Important</button>');
      $('#noteBoard').append(newNote);
  });

  $(document).on('click', '.deleteNote', function() {
      $(this).parent().fadeOut(300, function() {
          var deletedNote = $(this).detach();
          $('#restorePanel').append(deletedNote);
          deletedNote.find('.deleteNote').text('Restore').removeClass('deleteNote').addClass('restoreNote');
      });
  });

  $(document).on('click', '.markImportant', function() {
      $(this).parent().css('border', '2px solid red');
  });
});



